using { demo.db } from '../db/Schema';


service CatalogService {

    entity Projects as projection on db.Projects;
    entity Tasks as projection on db.Tasks;
    entity Users as projection on db.Users;

    @cds.persistence.skip
    entity Products {
        key ProductID : Integer;
        ProductName   : String;
        SupplierID    : Integer;
        CategoryID    : Integer;
        QuantityPerUnit : String;
        UnitPrice     : Decimal(19,4);
        UnitsInStock  : Integer;
        UnitsOnOrder  : Integer;
        ReorderLevel  : Integer;
        Discontinued  : Boolean;
    }

    @cds.persistence.skip
    entity Categories {
        key CategoryID : Integer;
        CategoryName   : String;
        Description    : String;
    }

    @cds.persistence.skip
    entity Customers {
        key CustomerID : String(5);
        CompanyName    : String(40);
        ContactName    : String(30);
        ContactTitle   : String(30);
        Address        : String(60);
        City           : String(15);
        Region         : String(15);
        PostalCode     : String(10);
        Country        : String(15);
        Phone          : String(24);
        Fax            : String(24);
    }

    @cds.persistence.skip
    entity Orders {
        key OrderID : Integer;
        CustomerID  : String(5);
        EmployeeID  : Integer;
        OrderDate   : DateTime;
        RequiredDate: DateTime;
        ShippedDate : DateTime;
        ShipVia     : Integer;
        Freight     : Decimal(19,4);
        ShipName    : String(40);
        ShipAddress : String(60);
        ShipCity    : String(15);
        ShipRegion  : String(15);
        ShipPostalCode : String(10);
        ShipCountry : String(15);
    }

}
