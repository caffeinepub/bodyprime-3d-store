import Map "mo:core/Map";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  type Product = {
    id : Nat;
    name : Text;
    price : Nat;
    description : Text;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.id, product2.id);
    };
  };

  var nextProductId = 3;

  let products = Map.fromIter<Nat, Product>([
    (
      1,
      {
        id = 1;
        name = "Whey Protein";
        price = 1999;
        description = "High-quality protein powder for muscle recovery.";
      },
    ),
    (
      2,
      {
        id = 2;
        name = "Pre Workout";
        price = 1499;
        description = "Energy-boosting formula for intense workouts.";
      },
    ),
  ].values());

  public query func listProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public shared ({ caller }) func addProduct(name : Text, price : Nat, description : Text) : async Nat {
    let newId = nextProductId;
    let newProduct = {
      id = newId;
      name;
      price;
      description;
    };
    products.add(newId, newProduct);
    nextProductId += 1;
    newId;
  };
};
