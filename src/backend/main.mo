import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Storage "mo:caffeineai-object-storage/Storage";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object Storage (for gallery images)
  include MixinObjectStorage();

  type Opportunity = {
    providerId : Principal;
    title : Text;
    description : Text;
    industry : Text;
    opportunityType : Text;
    country : Text;
    investmentRangeMin : Nat;
    investmentRangeMax : Nat;
    contactEmail : Text;
    status : Text;
    createdAt : Int;
  };

  module Opportunity {
    public func compare(o1 : Opportunity, o2 : Opportunity) : Order.Order {
      Nat.compare(o1.investmentRangeMin, o2.investmentRangeMin);
    };
  };

  type SeekerProfile = {
    seekerId : Principal;
    companyName : Text;
    bio : Text;
    country : Text;
    industries : Text;
    investmentCapacity : Nat;
    website : Text;
  };

  type InterestRequest = {
    seekerId : Principal;
    opportunityId : Nat;
    message : Text;
    createdAt : Int;
  };

  public type UserProfile = {
    role : Text; // "provider" or "seeker"
    name : Text;
  };

  public type GalleryImage = {
    id : Text;
    blob : Storage.ExternalBlob;
    fileName : Text;
    uploadedAt : Int;
  };

  // Storage variables
  var nextId = 1;
  let opportunities = Map.empty<Nat, Opportunity>();
  let seekerProfiles = Map.empty<Principal, SeekerProfile>();
  let interestRequests = Map.empty<Nat, InterestRequest>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let galleryImages = Map.empty<Text, GalleryImage>();

  // User Profile Management (required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Opportunity CRUD
  public shared ({ caller }) func createOpportunity(title : Text, description : Text, industry : Text, opportunityType : Text, country : Text, investmentRangeMin : Nat, investmentRangeMax : Nat, contactEmail : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only providers can create opportunities");
    };
    let id = nextId;
    nextId += 1;
    let opportunity : Opportunity = {
      providerId = caller;
      title;
      description;
      industry;
      opportunityType;
      country;
      investmentRangeMin;
      investmentRangeMax;
      contactEmail;
      status = "active";
      createdAt = Time.now();
    };
    opportunities.add(id, opportunity);
    id;
  };

  public query ({ caller }) func getOpportunity(id : Nat) : async Opportunity {
    switch (opportunities.get(id)) {
      case (null) { Runtime.trap("Opportunity not found") };
      case (?opportunity) {
        if (opportunity.status != "active") {
          if (opportunity.providerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
            Runtime.trap("Unauthorized: Cannot view inactive opportunity");
          };
        };
        opportunity;
      };
    };
  };

  public shared ({ caller }) func updateOpportunity(id : Nat, opportunityUpdate : Opportunity) : async () {
    switch (opportunities.get(id)) {
      case (null) { Runtime.trap("Opportunity not found") };
      case (?existing) {
        if (existing.providerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only update own opportunities");
        };
        opportunities.add(id, {
          opportunityUpdate with
          providerId = existing.providerId;
          createdAt = existing.createdAt;
        });
      };
    };
  };

  public shared ({ caller }) func deleteOpportunity(id : Nat) : async () {
    switch (opportunities.get(id)) {
      case (null) { Runtime.trap("Opportunity not found") };
      case (?opportunity) {
        if (opportunity.providerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only delete own opportunities");
        };
        opportunities.remove(id);
      };
    };
  };

  public query ({ caller }) func getAllOpportunitiesByProvider(providerId : Principal) : async [Opportunity] {
    if (providerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view own opportunities");
    };
    filterSortOpportunities(
      opportunities.entries<Nat, Opportunity>().toList(),
      func((_, opportunity)) { opportunity.providerId == providerId },
    );
  };

  func filterSortOpportunities(entries : List.List<(Nat, Opportunity)>, predicate : ((Nat, Opportunity)) -> Bool) : [Opportunity] {
    entries.filter(predicate).map<(Nat, Opportunity), Opportunity>(func((_, opportunity)) { opportunity }).toArray().sort();
  };

  // Seeker Profile CRUD
  public shared ({ caller }) func createOrUpdateSeekerProfile(profile : SeekerProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only seekers can create/update profiles");
    };
    seekerProfiles.add(caller, { profile with seekerId = caller });
  };

  public query ({ caller }) func getSeekerProfile(seekerId : Principal) : async ?SeekerProfile {
    seekerProfiles.get(seekerId);
  };

  // Express Interest
  public shared ({ caller }) func expressInterest(opportunityId : Nat, message : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only logged-in seekers can express interest");
    };
    switch (opportunities.get(opportunityId)) {
      case (null) { Runtime.trap("Opportunity not found") };
      case (?opportunity) {
        if (opportunity.status != "active") {
          Runtime.trap("Cannot express interest in inactive opportunity");
        };
        let id = nextId;
        nextId += 1;
        let interest : InterestRequest = {
          seekerId = caller;
          opportunityId;
          message;
          createdAt = Time.now();
        };
        interestRequests.add(id, interest);
        id;
      };
    };
  };

  // View Interests for Opportunity
  public query ({ caller }) func getInterestsForOpportunity(opportunityId : Nat) : async [InterestRequest] {
    switch (opportunities.get(opportunityId)) {
      case (null) { Runtime.trap("Opportunity not found") };
      case (?opportunity) {
        if (opportunity.providerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view interests for own opportunities");
        };
        getFilteredInterestRequests(func(interest) { interest.opportunityId == opportunityId });
      };
    };
  };

  func getFilteredInterestRequests(predicate : InterestRequest -> Bool) : [InterestRequest] {
    interestRequests.values().filter(predicate).toArray();
  };

  // Public Opportunity Listing
  public query ({ caller }) func getAllActiveOpportunities() : async [Opportunity] {
    filterSortOpportunities(
      opportunities.entries<Nat, Opportunity>().toList(),
      func((_, opportunity)) { opportunity.status == "active" },
    );
  };

  public query ({ caller }) func searchOpportunitiesByIndustry(industry : Text) : async [Opportunity] {
    filterSortOpportunities(
      opportunities.entries<Nat, Opportunity>().toList(),
      func((_, opportunity)) { opportunity.status == "active" and Text.equal(opportunity.industry, industry) },
    );
  };

  // Admin functions (ICP auth based)
  public query ({ caller }) func getAllOpportunities() : async [Opportunity] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all opportunities");
    };
    opportunities.values().toArray().sort();
  };

  public shared ({ caller }) func deactivateOpportunity(id : Nat) : async () {
    switch (opportunities.get(id)) {
      case (null) { Runtime.trap("Opportunity not found") };
      case (?opportunity) {
        opportunities.add(id, { opportunity with status = "inactive" });
      };
    };
  };

  public shared ({ caller }) func reactivateOpportunity(id : Nat) : async () {
    switch (opportunities.get(id)) {
      case (null) { Runtime.trap("Opportunity not found") };
      case (?opportunity) {
        opportunities.add(id, { opportunity with status = "active" });
      };
    };
  };

  public query ({ caller }) func getAllUsers() : async [Principal] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all users");
    };
    userProfiles.keys().toArray();
  };

  public query ({ caller }) func getPlatformStats() : async {
    totalOpportunities : Nat;
    activeOpportunities : Nat;
    totalSeekers : Nat;
    totalInterests : Nat;
  } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view platform stats");
    };
    let allOpps = opportunities.values().toArray();
    {
      totalOpportunities = allOpps.size();
      activeOpportunities = allOpps.filter(func(opp) { opp.status == "active" }).size();
      totalSeekers = seekerProfiles.size();
      totalInterests = interestRequests.size();
    };
  };

  // Public admin-panel functions (no ICP auth required - frontend enforces admin session)
  public query func getPublicPlatformStats() : async {
    totalOpportunities : Nat;
    activeOpportunities : Nat;
    totalSeekers : Nat;
    totalInterests : Nat;
  } {
    let allOpps = opportunities.values().toArray();
    {
      totalOpportunities = allOpps.size();
      activeOpportunities = allOpps.filter(func(opp) { opp.status == "active" }).size();
      totalSeekers = seekerProfiles.size();
      totalInterests = interestRequests.size();
    };
  };

  public query func getPublicAllOpportunities() : async [Opportunity] {
    opportunities.values().toArray().sort();
  };

  public type OpportunityWithId = {
    id : Nat;
    opportunity : Opportunity;
  };

  public query func getPublicAllOpportunitiesWithIds() : async [OpportunityWithId] {
    opportunities.entries<Nat, Opportunity>()
      .toArray()
      .map(func((id, opp)) : OpportunityWithId { { id; opportunity = opp } })
      .sort(func(a, b) { Nat.compare(a.opportunity.investmentRangeMin, b.opportunity.investmentRangeMin) });
  };

  // Gallery Management
  public shared ({ caller }) func addGalleryImage(blob : Storage.ExternalBlob, fileName : Text) : async Text {
    let id = nextId.toText();
    nextId += 1;
    let image : GalleryImage = {
      id;
      blob;
      fileName;
      uploadedAt = Time.now();
    };
    galleryImages.add(id, image);
    id;
  };

  public shared ({ caller }) func deleteGalleryImage(id : Text) : async Bool {
    switch (galleryImages.get(id)) {
      case (null) { false };
      case (?_) {
        galleryImages.remove(id);
        true;
      };
    };
  };

  public query func getAllGalleryImages() : async [GalleryImage] {
    galleryImages.values().toArray();
  };
};
