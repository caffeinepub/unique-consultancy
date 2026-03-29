import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
  };

  module ContactMessage {
    public func compare(c1 : ContactMessage, c2 : ContactMessage) : Order.Order {
      Text.compare(c1.name, c2.name);
    };
  };

  let admin = actor "2vxsx-fae" : actor {};
  let messages = Map.empty<Principal, ContactMessage>();

  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, message : Text) : async () {
    let contactMessage : ContactMessage = {
      name;
      email;
      message;
    };
    messages.add(caller, contactMessage);
  };

  public shared ({ caller }) func getAllMessages() : async [ContactMessage] {
    if (caller != admin) {
      Runtime.trap("Not authorized to access messages");
    };
    messages.values().toArray().sort();
  };
};
