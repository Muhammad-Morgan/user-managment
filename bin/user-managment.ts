#!/usr/bin/env node
import * as cdk from "aws-cdk-lib/core";
import { UserManagmentStack } from "../lib/user-managment-stack";
import { UserManagementTable } from "../lib/user-management-table";

const app = new cdk.App(); // initiating the app.
const dynamodbStack = new UserManagementTable(app, "UserManagementTable");
const usersApiStack = new UserManagmentStack(app, "UserApiStack", {
  dynamodbStack,
});
usersApiStack.addDependency(dynamodbStack);
