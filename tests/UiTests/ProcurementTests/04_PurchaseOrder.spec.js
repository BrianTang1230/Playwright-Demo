// import { region, test } from "@utils/commonFunctions/GlobalSetup";
// import LoginPage from "@UiFolder/pages/General/LoginPage";
// import SideMenuPage from "@UiFolder/pages/General/SideMenuPage";
// import editJson from "@utils/commonFunctions/EditJson";
// import { getFormValues } from "@UiFolder/functions/GetValues";
// import { checkLength } from "@UiFolder/functions/comFuncs";
// import {
//   validateFormValues,
//   validateDBValues,
//   validateGridValues,
// } from "@UiFolder/functions/ValidateValues";

// import { procurementSQLCommand } from "@UiFolder/queries/ProcurementQuery";
// import {
//   JsonPath,
//   InputPath,
//   DocNo,
// } from "@utils/data/uidata/procurementData.json";

// import { PurchaseOrderCreate } from "@UiFolder/pages/Procurement/03_PurchaseOrder";

// // ---------------- Set Global Variables ----------------
// let ou;
// let docNo;
// let sideMenu;
// let createValues;
// let editValues;
// let deleteSQL;
// let phaseCount = 0;
// const sheetName = "PROCUR_Data";
// const module = "Procurement";
// const submodule = null;
// const formName = "Purchase Order";
// const keyName = formName.split(" ").join("");
// const paths = InputPath[keyName + "Path"].split(",");
// const columns = InputPath[keyName + "Column"].split(",");

// test.describe.serial("Purchase Order Tests", () => {
//   // ---------------- Before All ----------------
//   test.beforeAll("Setup Excel, DB, and initial data", async ({ db, excel }) => {
//     // Load Excel values
//     [createValues, editValues, deleteSQL, ou] = await excel.loadExcelValues(
//       sheetName,
//       formName
//     );

//     await checkLength(paths, columns, createValues, editValues);

//     docNo = DocNo[keyName+region];
//     if (docNo)
//console.log(`${"=".repeat(90)}\nStart Running: ${formName}`);
//   });

//   // ---------------- Before Each ----------------
//   test.beforeEach("Login and Navigation", async ({ page }) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.login(module, submodule, formName);
//     sideMenu = new SideMenuPage(page);
//     await sideMenu.sideMenuBar.waitFor();
//   });

//   // ---------------- Create Test ----------------
//   test("Create Purchase Order", async ({ page, db }) => {
//     await db.deleteData(deleteSQL, { DocNo: docNo });

//     const { uiVals, gridVals } = await PurchaseOrderCreate(
//       page,
//       sideMenu,
//       paths,
//       columns,
//       createValues,
//       ou
//     );

//     docNo = await editJson(
//       JsonPath,
//       formName,
//       await page.locator("#txtHeaderDataPONum").inputValue()
//     );

//     const dbValues = await db.retrieveData(procurementSQLCommand(formName), {
//       DocNo: docNo,
//     });

//     await validateFormValues(createValues, columns, [...uiVals, ...gridVals]);
//     await validateDBValues(
//       [...createValues, ou],
//       [...columns, "OU"],
//       dbValues[0]
//     );
//   });

//   // ---------------- Edit Test ----------------

//   // ---------------- After All ----------------
//   test.afterAll(async ({ db }) => {
//     if (docNo) await db.deleteData(deleteSQL, { DocNo: docNo });

//     await editJson(JsonPath, formName, "");
// console.log(`End Tests Running: ${formName}\n${"=".repeat(90)}`);
//   });
// });
