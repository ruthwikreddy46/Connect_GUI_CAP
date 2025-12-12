const cds = require('@sap/cds');
const axios = require('axios');

module.exports = cds.service.impl(async function() {

    const { Products, Categories, Customers, Orders } = this.entities;

    // ----- Products -----
    this.on('READ', Products, async (req) => {
        try {
            const response = await axios.get('https://services.odata.org/V3/Northwind/Northwind.svc/Products?$format=json');
            // Transform/Filter data if needed
            return response.data.value.map(p => ({
                ProductID: p.ProductID,
                ProductName: p.ProductName,
                SupplierID: p.SupplierID,
                CategoryID: p.CategoryID,
                QuantityPerUnit: p.QuantityPerUnit,
                UnitPrice: p.UnitPrice,
                UnitsInStock: p.UnitsInStock,
                UnitsOnOrder: p.UnitsOnOrder,
                ReorderLevel: p.ReorderLevel,
                Discontinued: p.Discontinued
            }));
        } catch (err) {
            req.error({ message: 'Failed to fetch products', code: 500 });
        }
    });

    // ----- Categories -----
    this.on('READ', Categories, async (req) => {
        try {
            const response = await axios.get('https://services.odata.org/V3/Northwind/Northwind.svc/Categories?$format=json');
            return response.data.value.map(c => ({
                CategoryID: c.CategoryID,
                CategoryName: c.CategoryName,
                Description: c.Description
            }));
        } catch (err) {
            req.error({ message: 'Failed to fetch categories', code: 500 });
        }
    });

    // ----- Customers -----
    this.on('READ', Customers, async (req) => {
        try {
            const response = await axios.get('https://services.odata.org/V3/Northwind/Northwind.svc/Customers?$format=json');
            return response.data.value.map(c => ({
                CustomerID: c.CustomerID,
                CompanyName: c.CompanyName,
                ContactName: c.ContactName,
                ContactTitle: c.ContactTitle,
                Address: c.Address,
                City: c.City,
                Region: c.Region,
                PostalCode: c.PostalCode,
                Country: c.Country,
                Phone: c.Phone,
                Fax: c.Fax
            }));
        } catch (err) {
            req.error({ message: 'Failed to fetch customers', code: 500 });
        }
    });

    // ----- Orders -----
    this.on('READ', Orders, async (req) => {
        try {
            const response = await axios.get('https://services.odata.org/V3/Northwind/Northwind.svc/Orders?$format=json');
            return response.data.value.map(o => ({
                OrderID: o.OrderID,
                CustomerID: o.CustomerID,
                EmployeeID: o.EmployeeID,
                OrderDate: o.OrderDate,
                RequiredDate: o.RequiredDate,
                ShippedDate: o.ShippedDate,
                ShipVia: o.ShipVia,
                Freight: o.Freight,
                ShipName: o.ShipName,
                ShipAddress: o.ShipAddress,
                ShipCity: o.ShipCity,
                ShipRegion: o.ShipRegion,
                ShipPostalCode: o.ShipPostalCode,
                ShipCountry: o.ShipCountry
            }));
        } catch (err) {
            req.error({ message: 'Failed to fetch orders', code: 500 });
        }
    });

});
