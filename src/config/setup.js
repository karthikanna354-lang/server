import AdminJS from "adminjs";
import AdminJSFastify from "@adminjs/fastify";
import * as AdminJSMongoose from "@adminjs/mongoose";
import * as Models from "../models/index.js";
import { authenticate, COOKIE_PASSWORD, sessionStore } from "./config.js";
import { dark, light, noSidebar } from "@adminjs/themes";

AdminJS.registerAdapter(AdminJSMongoose)

export const admin = new AdminJS({
    resources:[
        {
            resource: Models.Customer,
            options: {
              listProperties: ["phone", "role", "isActivated"],
              filterProperties: ["phone", "role"],
            },
          },
          {
            resource: Models.DeliveryPartner,
            options: {
              listProperties: ["email", "role", "isActivated"],
              filterProperties: ["email", "role"],
            },
          },
          {
            resource: Models.Admin,
            options: {
              listProperties: ["email", "role", "isActivated"],
              filterProperties: ["email", "role"],
            },
          },
        { resource: Models.Branch },
        { 
          resource: Models.Category,
          options: {
            listProperties: ["name", "image", "quickDeliveryOnly"],
            filterProperties: ["name", "quickDeliveryOnly"],
          },
        },
        { 
          resource: Models.SubCategory,
          options: {
            listProperties: ["name", "category", "deliveryType"],
            filterProperties: ["category", "deliveryType"],
            properties: {
              deliveryType: {
                availableValues: [
                  { value: "quick", label: "Quick Delivery (Kadapa only)" },
                  { value: "scheduled", label: "Scheduled Delivery" },
                  { value: "both", label: "Both Quick & Scheduled" },
                ],
              },
            },
          },
        },
        { 
          resource: Models.Product,
          options: {
            listProperties: ["name", "price", "category", "subcategory"],
            filterProperties: ["category", "subcategory"],
          },
        },
        { resource: Models.Order },
        { resource: Models.Counter },
    ],
    branding: {
        companyName: "EcoGoKart",
        withMadeWithLove: false,
    },
    defaultTheme:dark.id,
    availableThemes: [dark,light,noSidebar],
    rootPath:'/admin'
})

export const buildAdminRouter = async(app)=>{
    await AdminJSFastify.buildAuthenticatedRouter(
        admin,
        {
            authenticate,
            cookiePassword:COOKIE_PASSWORD,
            cookieName:'adminjs'
        },
        app,
        {
            store:sessionStore,
            saveUnintialized: true,
            secret: COOKIE_PASSWORD,
            cookie: {
              httpOnly: process.env.NODE_ENV === "production",
              secure: process.env.NODE_ENV === "production",
            },
        }
    )
}