import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";

actor {
  type Booking = {
    name : Text;
    phone : Text;
    address : Text;
    serviceType : Text;
    preferredDateTime : Int;
    message : Text;
    submittedAt : Int;
  };

  type ContactMessage = {
    name : Text;
    phone : Text;
    email : Text;
    message : Text;
    submittedAt : Int;
  };

  var bookingCount = 0;
  var contactCount = 0;

  let bookingsList = List.empty<Booking>();
  let contactsList = List.empty<ContactMessage>();

  public shared ({ caller }) func submitBooking(booking : Booking) : async () {
    let newBooking : Booking = {
      booking with
      submittedAt = Time.now();
    };

    bookingsList.add(newBooking);
    bookingCount += 1;
  };

  public shared ({ caller }) func submitContactMessage(contact : ContactMessage) : async () {
    let newContact : ContactMessage = {
      contact with
      submittedAt = Time.now();
    };

    contactsList.add(newContact);
    contactCount += 1;
  };

  public query ({ caller }) func getAllBookings() : async [Booking] {
    bookingsList.toArray();
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    contactsList.toArray();
  };

  public query ({ caller }) func getBookingCount() : async Nat {
    bookingCount;
  };

  public query ({ caller }) func getContactCount() : async Nat {
    contactCount;
  };

  public query ({ caller }) func ping() : async Text {
    "Pong!";
  };
};
