import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  let waitlist = List.empty<Text>();
  let sceneDescriptions = List.empty<Text>();

  public shared ({ caller }) func joinWaitlist(email : Text) : async Nat {
    switch (waitlist.values().find(func(existingEmail) { existingEmail == email })) {
      case (?_) { Runtime.trap("This email is already on the waitlist!") };
      case (null) {
        waitlist.add(email);
        waitlist.size();
      };
    };
  };

  public shared ({ caller }) func addSceneDescription(description : Text) : async () {
    sceneDescriptions.add(description);
  };

  public query ({ caller }) func getSceneDescriptions() : async [Text] {
    sceneDescriptions.toArray();
  };

  public query ({ caller }) func getWaitlistCount() : async Nat {
    waitlist.size();
  };
};
