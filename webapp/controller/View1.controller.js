sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/UIComponent"
], function (Controller, JSONModel, UIComponent) {
    "use strict";

    return Controller.extend("com.sales.salesodata.controller.View1", {

        onInit: function () {
            var oData = {
                SalesOrders: [
                    {
                        OrderID: "SO1001",
                        OrderDate: "2024-01-10",
                        Amount: 1500,
                        Status: "Open",
                        ToCustomer: {
                            CustomerID: "C001",
                            Name: "Acme Corp"
                        }
                    },
                    {
                        OrderID: "SO1002",
                        OrderDate: "2024-01-12",
                        Amount: 3200,
                        Status: "Completed",
                        ToCustomer: {
                            CustomerID: "C002",
                            Name: "Global Stores"
                        }
                    },
                    {
                        OrderID: "SO1003",
                        OrderDate: "2024-01-15",
                        Amount: 800,
                        Status: "In Process",
                        ToCustomer: {
                            CustomerID: "C003",
                            Name: "Blue Retail"
                        }
                    }
                ]
            };

            // Create and set JSON model
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },

        onCustomerPress: function (oEvent) {
            var oContext = oEvent.getSource().getBindingContext();

            var sCustomerId = oContext.getProperty("ToCustomer/CustomerID");
            var sCustomerName = oContext.getProperty("ToCustomer/Name");

            // Demo action
            sap.m.MessageToast.show(
                "Customer: " + sCustomerName + " (" + sCustomerId + ")"
            );

          
        }

    });
});
