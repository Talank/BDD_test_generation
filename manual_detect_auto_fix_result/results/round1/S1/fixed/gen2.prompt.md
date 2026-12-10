# ROLE
You write the cucumber-js step definitions for a Gherkin scenario in an existing project.
The scenario says what to test; your code wires each step to the project's existing code.

# RULES
1. Define every step of the scenario, Background included, and nothing else: one step definition per distinct step text.
2. Each step definition does what its step text says, no more and no less.
3. Call only code listed in PROJECT CODE, the Cucumber API, Node.js built-ins and the libraries the
   project already imports. Never invent a function, field, selector or URL.
4. Keep each step's text exactly as written. Values that vary become parameters: quoted text → {string},
   a number → {int} or {float}. In a Scenario Outline, match the values that Examples put in, not `<name>`.
5. Share values between steps the way the project does (through `this`, or through injected binding classes).
   Use `async function`, not arrow functions, when a step uses `this`.
6. Return one complete file in a single ```typescript block. It is saved as `src/web/steps/generated.steps.ts`:
   write its imports relative to that path, in the style of STEP FILES.

# PROJECT CODE (declarations only)
```ts
// ---- src/api/constants/Constants.ts ----
export default class Constants{
    static readonly SESSION_EP = "/session";
    static readonly AUTHOR_EP = "/author?session_id=";
    static readonly SINGLE_AUTHOR_EP = "/author/{0}?session_id={1}";
    static readonly BOOK_EP = "/book?session_id=";
    static readonly SINGLE_BOOK_EP = "/book/{0}?session_id={1}";
    static readonly SEARCH_BOOK_EP = "/book/search?session_id=";
    static readonly ID_JSON_PATH = "$.Id";
    static readonly AUTHOR_ID_JSON_PATH = "$.AuthorId";
    static readonly DATE_ADDED_ISO_JSON_PATH = "$.DateAddedIso";
    static readonly GENRE_ID_JSON_PATH = "$.GenreId";
    static readonly OUT_OF_PRINT_JSON_PATH = "$.IsOutOfPrint";
    static readonly NAME_JSON_PATH = "$.Name";
    static readonly FIRST_ID_JSON_PATH = "$[0].Id";
    static readonly FIRST_AUTHOR_ID_JSON_PATH = "$[0].AuthorId";
    static readonly FIRST_DATE_ADDED_ISO_JSON_PATH = "$[0].DateAddedIso";
    static readonly FIRST_GENRE_ID_JSON_PATH = "$[0].GenreId";
    static readonly FIRST_OUT_OF_PRINT_JSON_PATH = "$[0].IsOutOfPrint";
    static readonly FIRST_NAME_JSON_PATH = "$[0].Name";
    static readonly ADD_SOAP_ACTION = "http://tempuri.org/Add";
    static readonly SUBTRACT_SOAP_ACTION = "http://tempuri.org/Subtract";
    static readonly MULTIPLY_SOAP_ACTION = "http://tempuri.org/Multiply";
    static readonly DIVIDE_SOAP_ACTION = "http://tempuri.org/Divide";
    static readonly ADD_RESULT_XPATH = "//*[local-name()='AddResult']/text()";
    static readonly SUBTRACT_RESULT_XPATH = "//*[local-name()='SubtractResult']/text()";
    static readonly MULTIPLY_RESULT_XPATH = "//*[local-name()='MultiplyResult']/text()";
    static readonly DIVIDE_RESULT_XPATH = "//*[local-name()='DivideResult']/text()";
    static readonly USER = "librarian";
    static readonly CONTENT_TYPE = "content-type";
    static readonly APPLICATION_JSON = "application/json";
    static readonly ACCEPT = "accept";
    static readonly AUTHORIZATION = "authorization";
    static readonly BASIC = "Basic";
    static readonly BASE64 = "base64";
    static readonly STATUS_CODE = "Status Code";
    static readonly SESSION = "Session";
    static readonly AUTHORS = "Authors"
    static readonly SINGLE_AUTHOR = "Single Author";
    static readonly BOOKS = "Books"
    static readonly SINGLE_BOOK = "Single Book";
    static readonly TEXT_XML = "text/xml;charset=UTF-8"
    static readonly SOAP_ACTION = "SOAPAction";
    static readonly XML_FORMAT = ".xml";
    static readonly ADD = "add";
    static readonly SUBTRACT = "subtract";
    static readonly MULTIPLY = "multiply";
    static readonly DIVIDE = "divide";
    static readonly BOOK_JSON = "book.json";
    static readonly SEARCH_BOOK = "Search Book";
}

// ---- src/support/config/hooks.ts ----
import { Before, BeforeAll, AfterAll, After, setDefaultTimeout, ITestCaseHookParameter, Status, formatterHelpers } from "@cucumber/cucumber";
import { Browser } from "@playwright/test";
import WebBrowser from "../manager/Browser";
import fse from "fs-extra";
import UIActions from "../playwright/actions/UIActions";
import Log from "../logger/Log";
import RESTRequest from "../playwright/API/RESTRequest";
import SOAPRequest from "../playwright/API/SOAPRequest";
const timeInMin: number = 60 * 1000;
setDefaultTimeout(Number.parseInt(process.env.TEST_TIMEOUT, 10) * timeInMin);
let browser: Browser;
BeforeAll(async function () { ... });
AfterAll(async function () { ... });
Before(async function ({ pickle, gherkinDocument }: ITestCaseHookParameter) { ... });
After(async function ({ result, pickle, gherkinDocument }: ITestCaseHookParameter) { ... });

// ---- src/support/constants/BrowserConstants.ts ----
export default class BrowserConstants {
    static readonly CHROME = "chrome";
    static readonly FIREFOX = "firefox";
    static readonly WEBKIT = "webkit";
    static readonly MSEDGE = "msedge";
    static readonly EDGE = "edge";
    static readonly CHROMIUM = "chromium";
    static readonly BLANK = "";
}

// ---- src/support/constants/CommonConstants.ts ----
export default class CommonConstants {
  static readonly SEMICOLON = ';';
  static readonly BLANK = '';
  static readonly ZERO = 0;
  static readonly ONE = 1;
  static readonly TWO = 2;
  static readonly THREE = 3;
  static readonly HALF = 0.5;
  static readonly ONE_THOUSAND = 1000;
  static readonly DOWNLOAD_PATH = "./test-results/downloads/";
  static readonly SOAP_XML_REQUEST_PATH = "src/resources/API/SOAP/";
  static readonly REST_JSON_REQUEST_PATH = "src/resources/API/REST/";
  static readonly TEST_FOLDER_PATH = "../../tests/";
  static readonly TEST_SUITE_FILE_FORMAT = ".test.ts";
  static readonly PARALLEL_MODE = "parallel";
  static readonly SERIAL_MODE = "serial";
  static readonly REPORT_TITLE = "Test Execution Report";
  static readonly RESULTS_PATH = "./test-results/results";
  static readonly JUNIT_RESULTS_PATH = `${CommonConstants.RESULTS_PATH}/results.xml`;
  static readonly SIXTY = 60;
  static readonly WAIT = parseInt(process.env.WAIT_TIME, 10) * CommonConstants.ONE_THOUSAND * CommonConstants.SIXTY;
}

// ---- src/support/constants/DBConstants.ts ----
export default class DBConstants {
    static readonly PROTOCOL = ';PROTOCOL=TCPIP';
    static readonly CERTIFICATE = ';trustServerCertificate=true;encrypt=false';
    static readonly USER = 'user:';
    static readonly PASSWORD = 'password:';
    static readonly CONNECTION_STRING = 'connectString:';
}

// ---- src/support/constants/HTMLConstants.ts ----
export default class HTMLConstants {
    static readonly OPTION = "option";
    static readonly SELECTED_OPTION = "option[selected='selected']";
}

// ---- src/support/logger/Log.ts ----
import { ICreateAttachment } from '@cucumber/cucumber/lib/runtime/attachment_manager';
import winston from 'winston';
const Logger = winston.createLogger({
    transports: [
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.uncolorize({ level: true, message: true, raw: true }),
                winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                winston.format.align(),
                winston.format.printf((info) => `${info.timestamp} ${info.level}: ${info.message}`),
            ),
        }),
        new winston.transports.File({
            filename: 'test-results/logs/execution.log',
            format: winston.format.combine(
                winston.format.uncolorize({ level: true, message: true, raw: true }),
                winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                winston.format.align(),
                winston.format.printf((info) => `${info.timestamp} ${info.level}: ${info.message}`),
            ),
        }),
    ],
});
const TEST_SEPARATOR = "##############################################################################";
export default class Log {
    public static testBegin(scenario: string): void { ... }
    public static testEnd(scenario: string, status: string): void { ... }
    private static printLogs(msg: string, separator: string) { ... }
    public static info(message: string): void { ... }
    public static error(error: string): void { ... }
    public static attachText(attach: ICreateAttachment, message: string): void { ... }
}

// ---- src/support/manager/Browser.ts ----
import { chromium, ChromiumBrowser, firefox, FirefoxBrowser, LaunchOptions, webkit, WebKitBrowser } from "@playwright/test";
import BrowserConstants from "../constants/BrowserConstants";
const browserOptions: LaunchOptions = {
    slowMo: 50,
    args: ["--start-maximized", "--disable-extensions", "--disable-plugins"],
    firefoxUserPrefs: {
        'media.navigator.streams.fake': true,
        'media.navigator.permission.disabled': true,
    },
    headless: false,
    timeout: Number.parseInt(process.env.BROWSER_LAUNCH_TIMEOUT, 10),
    downloadsPath: "./test-results/downloads",
};
export default class Browser {
    public static async launch() { ... }
}

// ---- src/support/playwright/API/RESTRequest.ts ----
import { Page, APIResponse } from '@playwright/test';
import fs from 'fs';
import fetchToCurl from 'fetch-to-curl';
import CommonConstants from '../../constants/CommonConstants';
import StringUtil from '../../utils/StringUtil';
import RESTResponse from "./RESTResponse";
import Log from '../../logger/Log';
import { ICreateAttachment } from '@cucumber/cucumber/lib/runtime/attachment_manager';
export default class RESTRequest {
    constructor(private page: Page) { ... }
    public async createRequestBody(jsonFileName: string, data: any): Promise<string> { ... }
    public async post(attach: ICreateAttachment, endPoint: string, requestHeader: any, jsonAsString: string,
        description: string): Promise<RESTResponse> { ... }
    private async setRestResponse(attach: ICreateAttachment, response: APIResponse, description: string): Promise<RESTResponse> { ... }
    public async get(attach: ICreateAttachment, endPoint: string, requestHeader: any, description: string): Promise<RESTResponse> { ... }
    public async put(attach: ICreateAttachment, endPoint: string, requestHeader: any, jsonAsString: any,
        description: string): Promise<RESTResponse> { ... }
    public async patch(attach: ICreateAttachment, endPoint: string, requestHeader: any, jsonAsString: any,
        description: string): Promise<RESTResponse> { ... }
    public async delete(attach: ICreateAttachment, endPoint: string, requestHeader: any, description: string): Promise<RESTResponse> { ... }
    private printRequest(attach: ICreateAttachment, endPoint: string, requestHeader: any, jsonRequestBody: string, method: string) { ... }
}

// ---- src/support/playwright/API/RESTResponse.ts ----
import jp from "jsonpath";
import Log from "../../logger/Log";
export default class RESTResponse {
    public constructor(private headers: any, private body: string, private status: number,
        private description: string) { ... }
    public async getTagContentByJsonPath(jsonPath: string, description: string): Promise<string> { ... }
    public async getHeaderValueByKey(key: string): Promise<string> { ... }
    public async getStatusCode(): Promise<number> { ... }
    public async getBody(): Promise<string> { ... }
    public async getHeaders(): Promise<string> { ... }
}

// ---- src/support/playwright/API/RequestHeader.ts ----
export default class RequestHeader {
    private map = new Map<string, any>();
    public set(key: string, value: any): RequestHeader { ... }
    public get() { ... }
}

// ---- src/support/playwright/API/SOAPRequest.ts ----
import soapRequest from "easy-soap-request";
import format from "xml-formatter";
import fs from 'fs';
import SOAPResponse from "./SOAPResponse";
import StringUtil from "../../utils/StringUtil";
import CommonConstants from "../../constants/CommonConstants";
import Log from "../../logger/Log";
import { ICreateAttachment } from "@cucumber/cucumber/lib/runtime/attachment_manager";
export default class SOAPRequest {
    private async createRequestBody(attach: ICreateAttachment, xmlFileName: string, data: any): Promise<string> { ... }
    public async post(attach: ICreateAttachment, endPoint: string, requestHeader: any, fileName: string,
        requestData: any, description: string): Promise<SOAPResponse> { ... }
}

// ---- src/support/playwright/API/SOAPResponse.ts ----
import Log from "../../logger/Log";
import XMLParserUtil from "../../utils/XMLParserUtil";
export default class SOAPResponse {
    public constructor(private headers: any, private body: any, private status: number, private description: string) { ... }
    public async getTagContentByXpath(xPathExpression: string, description: string): Promise<string> { ... }
    public async getAttributeValueByXpath(xPathExpression: string, description: string): Promise<string> { ... }
    public async getHeaderValueByKey(key: string): Promise<string> { ... }
    public async getStatusCode(): Promise<number> { ... }
    public async getBody(): Promise<string> { ... }
    public async getHeaders(): Promise<string> { ... }
}

// ---- src/support/playwright/actions/AlertActions.ts ----
import { Page } from "@playwright/test";
export default class AlertActions {
  constructor(private page: Page) { ... }
  public async accept(promptText?: string): Promise<string> { ... }
  public async dismiss(): Promise<string> { ... }
}

// ---- src/support/playwright/actions/CheckBoxActions.ts ----
import { Locator } from "@playwright/test";
import CommonConstants from "../../constants/CommonConstants";
import Log from "../../logger/Log";
export default class CheckBoxActions {
  private locator: Locator;
  private description: string;
  public setLocator(locator: Locator, description: string): CheckBoxActions { ... }
  public async check() { ... }
  public async uncheck() { ... }
  public async isChecked(): Promise<boolean> { ... }
}

// ---- src/support/playwright/actions/DropDownActions.ts ----
import { Locator } from "@playwright/test";
import CommonConstants from "../../constants/CommonConstants";
import HTMLConstants from "../../constants/HTMLConstants";
import Log from "../../logger/Log";
export default class DropDownActions {
  private locator: Locator;
  private description: string;
  public setLocator(locator: Locator, description: string): DropDownActions { ... }
  public async selectByValue(value: string) { ... }
  public async selectByVisibleText(text: string) { ... }
  public async selectByIndex(index: number) { ... }
  public async getAllOptions(): Promise<string[]> { ... }
  public async getAllSelectedOptions(): Promise<string[]> { ... }
}

// ---- src/support/playwright/actions/EditBoxActions.ts ----
import { Locator } from "@playwright/test";
import Log from "../../logger/Log";
import UIElementActions from "./UIElementActions";
export default class EditBoxActions extends UIElementActions {
  public setEditBox(selector: string, description: string): EditBoxActions { ... }
  public setLocator(locator: Locator, description: string): EditBoxActions { ... }
  public async fill(value: string) { ... }
  public async type(value: string) { ... }
  public async fillAndTab(value: string) { ... }
  public async typeAndTab(value: string) { ... }
}

// ---- src/support/playwright/actions/UIActions.ts ----
import { Page } from "@playwright/test";
import CommonConstants from "../../constants/CommonConstants";
import Log from "../../logger/Log";
import AlertActions from "./AlertActions";
import CheckBoxActions from "./CheckBoxActions";
import DropDownActions from "./DropDownActions";
import EditBoxActions from "./EditBoxActions";
import UIElementActions from "./UIElementActions";
export default class UIActions {
  private elementAction: UIElementActions;
  private editBoxAction: EditBoxActions;
  private checkboxAction: CheckBoxActions;
  private dropdownAction: DropDownActions;
  private alertAction: AlertActions;
  constructor(private page: Page) { ... }
  public getPage(): Page { ... }
  public setPage(page: Page) { ... }
  public closePage() { ... }
  public alert() { ... }
  public editBox(selector: string, description: string) { ... }
  public element(selector: string, description: string) { ... }
  public dropdown(selector: string, description: string) { ... }
  public checkbox(selector: string, description: string) { ... }
  public async goto(URL: string, description: string) { ... }
  public async goBack(description: string) { ... }
  public async goForward(description: string) { ... }
  public async pageRefresh() { ... }
  public async keyPress(key: string, description: string) { ... }
  public async waitForNavigation() { ... }
  public async waitForLoadState() { ... }
  public async waitForDomContentLoaded() { ... }
  public async switchToNewWindow(selector: string, description: string): Promise<Page> { ... }
  public async acceptAlertOnElementClick(selector: string, description: string): Promise<string> { ... }
  public async dismissAlertOnElementClick(selector: string, description: string): Promise<string> { ... }
  public async acceptPromptOnElementClick(selector: string, description: string, promptText: string): Promise<string> { ... }
  private async handleAlert(selector: string, description: string, message: Promise<string>): Promise<string> { ... }
  public async getPageTitle(): Promise<string> { ... }
  public async downloadFile(selector: string, description: string): Promise<string> { ... }
  public async pauseInSecs(sec: number) { ... }
}

// ---- src/support/playwright/actions/UIElementActions.ts ----
import { Locator, Page } from "@playwright/test";
import CommonConstants from "../../constants/CommonConstants";
import Log from "../../logger/Log";
export default class UIElementActions {
  protected locator: Locator;
  protected description: string;
  protected selector: string;
  constructor(private page: Page) { ... }
  public getLocator(): Locator { ... }
  public getLocators(): Locator { ... }
  public setElement(selector: string, description: string): UIElementActions { ... }
  public setLocator(locator: Locator, description: string): UIElementActions { ... }
  public async click() { ... }
  public async doubleClick() { ... }
  public async scrollIntoView() { ... }
  public async waitTillInvisible() { ... }
  public async waitTillDetached() { ... }
  public async waitTillVisible() { ... }
  public async waitForPresent() { ... }
  public async hover() { ... }
  public async getInputValue(): Promise<string> { ... }
  public async getTextContent(): Promise<string> { ... }
  public async getAttribute(attributeName: string): Promise<string> { ... }
  public async getInnerHTML(): Promise<string> { ... }
  public async getInnerText(): Promise<string> { ... }
  public async isEditable(sec: number): Promise<boolean> { ... }
  public async isEnabled(sec: number): Promise<boolean> { ... }
  public async isVisible(sec: number): Promise<boolean> { ... }
  public async keyPress(key: string) { ... }
  public async getAllTextContent(): Promise<string[]> { ... }
  public async getCount(): Promise<number> { ... }
  public async mouseClick() { ... }
  public async jsClick() { ... }
}

// ---- src/support/playwright/asserts/Assert.ts ----
import { test, expect } from "@playwright/test";
import Log from "../../logger/Log";
export default class Assert {
    public static async assertTrue(condition: boolean, description: string, softAssert = false) { ... }
    public static async assertContains(value1: string, value2: string, description: string, softAssert = false) { ... }
    public static async assertContainsIgnoreCase(value1: string, value2: string, description: string,
        softAssert = false) { ... }
    public static async assertEqualsIgnoreCase(actual: string, expected: string, description: string,
        softAssert = false) { ... }
    public static async assertEquals(actual: any, expected: any, description: string, softAssert = false) { ... }
    public static async assertFalse(condition: boolean, description: string, softAssert = false) { ... }
    public static async assertNotContains(actual: any, expected: any, description: string, softAssert = false) { ... }
    public static async assertNotEquals(actual: any, expected: any, description: string, softAssert = false) { ... }
    public static async assertNotNull(value: any, description: string, softAssert = false) { ... }
    public static async assertNull(value: any, description: string, softAssert = false) { ... }
    public static async assertUndefined(value: any, description: string, softAssert = false) { ... }
    public static async assertToBeEmpty(value: any, description: string, softAssert = false) { ... }
}

// ---- src/support/reporter/CucumberReporter.ts ----
import DateUtil from "../utils/DateUtil";
import EnvUtil from "../utils/EnvUtil";
var reporter = require('cucumber-html-reporter');
export default class CucumberReporter {
    public static generate() { ... }
}
CucumberReporter.generate();

// ---- src/support/reporter/HTMLReporter.ts ----
import DateUtil from '../utils/DateUtil';
import EnvUtil from '../utils/EnvUtil';
export default class HTMLReporter {
    public static generateReport() { ... }
}
HTMLReporter.generateReport();

// ---- src/support/utils/CLIUtil.ts ----
export default class CLIUtil {
  public static getValueOf(argumentName: string): string { ... }
}

// ---- src/support/utils/DBUtil.ts ----
import * as sql from "mssql";
import oracledb from "oracledb";
import CommonConstants from "../constants/CommonConstants";
import DBConstants from "../constants/DBConstants";
export default class DBUtil {
  public static async executeMSSQLQuery(dbConfig: string, query: string) { ... }
  public static async executeOracleQuery(dbConfig: string, query: string) { ... }
  public static async executeDB2Query(dbConfig: string, query: string) { ... }
}

// ---- src/support/utils/DateUtil.ts ----
import moment from 'moment';
export default class DateUtil {
   public static dateGenerator(format: string, days: number, months: number, years: number): string { ... }
   public static dateCustomizer(date: string, format: string, days: number, months: number, years: number): string { ... }
   public static timeGenerator(format: string, hours: number, minutes: number): string { ... }
}

// ---- src/support/utils/EnvUtil.ts ----
export default class EnvUtil {
    public static setEnv() { ... }
}

// ---- src/support/utils/PDFUtil.ts ----
import fs from "fs";
import pdfParse from "pdf-parse";
export default class PDFUtil {
    public static async getText(filePath: string): Promise<string> { ... }
    public static async getNumberOfPages(filePath: string): Promise<number> { ... }
    public static async getInfo(filePath: string): Promise<any> { ... }
}

// ---- src/support/utils/StringUtil.ts ----
import randomString from "randomstring";
import format from "string-format";
export default class StringUtil {
  public static formatString(str: string, ...replaceValue: string[]): string { ... }
  public static formatStringValue(str: string, replaceValue: any): string { ... }
  public static replaceAll(str: string, searchValue: string, replaceValue: string): string { ... }
  public static getRegXLocator(str: string, regex: RegExp, value: string) { ... }
  public static randomAlphanumericString(length: number): string { ... }
  public static randomAlphabeticString(length: number): string { ... }
  public static randomUppercaseString(length: number): string { ... }
  public static randomLowercaseString(length: number): string { ... }
  public static randomNumberString(length: number): string { ... }
  public static formatStringFromObject(str: string, obj: any): string { ... }
}

// ---- src/support/utils/XMLParserUtil.ts ----
const xpath = require('xpath');
const Dom = require('xmldom').DOMParser;
export default class XMLParserUtil {
    public static getTagContentByXpath(xml: string, xPathExpression: string): string { ... }
    public static getAttributeValueByXpath(xml: string, xPathExpression: string): string { ... }
}

// ---- src/web/constants/Constants.ts ----
export default class Constants {
    static readonly PRODUCT = "Product";
    static readonly SEARCH_BUTTON = "Search Button";
    static readonly MESSAGE = "Message";
    static readonly MY_ACCOUNT = "My Account";
    static readonly LOGOUT = "Logout";
    static readonly REGISTER = "Register";
    static readonly FIRST_NAME = "First Name";
    static readonly  LAST_NAME = "Last Name";
    static readonly  EMAIL = "Email";
    static readonly  TELEPHONE = "Telephone";
    static readonly  PASSWORD = "Password";
    static readonly  CONFIRM_PASSWORD = "Confirm Password";
    static readonly PRIVACY_POLICY = "Privacy Policy";
    static readonly CONTINUE = "Continue";
}

// ---- src/web/pages/CommonPage.ts ----
import UIActions from "../../support/playwright/actions/UIActions";
import Assert from "../../support/playwright/asserts/Assert";
import StringUtil from "../../support/utils/StringUtil";
import Constants from "../constants/Constants";
export default class CommonPage {
    constructor(private web: UIActions) { ... }
    private SUCCESS_MESSAGE_TEXT = "h1.page-title";
    private SEARCH_TEXTBOX = "[name='search']";
    private SEARCH_BUTTON = ".search-button";
    private MY_ACCOUNT_LINK = "//li[contains(@class,'dropdown')]//span[contains(text(),'My account')]";
    private MENU_LINK = "//ul[contains(@class,'dropdown-menu')]//span[contains(text(),'{0}')]";
    public async searchProduct(product: string) { ... }
    public async logout() { ... }
    public async navigateToRegisterUser() { ... }
    public async verifyTitleMessage(message: string) { ... }
}

// ---- src/web/pages/HomePage.ts ----
import UIActions from "../../support/playwright/actions/UIActions";
import Assert from "../../support/playwright/asserts/Assert";
import Constants from "../constants/Constants";
export default class HomePage {
    constructor(private web: UIActions) { ... }
    public async navigateToHomePage() { ... }
}

// ---- src/web/pages/RegisterUserPage.ts ----
import UIActions from "../../support/playwright/actions/UIActions";
import Assert from "../../support/playwright/asserts/Assert";
import StringUtil from "../../support/utils/StringUtil";
import Constants from "../constants/Constants";
export default class RegisterUserPage {
    constructor(private web: UIActions) { ... }
    private FIRST_NAME_TEXTBOX = "#input-firstname";
    private LAST_NAME_TEXTBOX = "#input-lastname";
    private EMAIL_TEXTBOX = "#input-email";
    private TELEPHONE_TEXTBOX = "#input-telephone";
    private PASSWORD_TEXTBOX = "#input-password";
    private CONFIRM_PASSWORD_TEXTBOX = "#input-confirm";
    private SUBSCRIBE_RADIO = "[for='input-newsletter-{0}']";
    private PRIVACY_POLICY_CHECKBOX = "[for='input-agree']";
    private PRIVACY_POLICY_LINK = "//a/b[text()='Privacy Policy']";
    private CONTINUE_BUTTON = "[value='Continue']";
    public async enterRegistrationDetails(firstName: string, lastName: string, email: string, telephone: string, password: string, confirmPassword: string, subscribe: string) { ... }
    public async agreePrivacyPolicy() { ... }
    public async clickContinueButton() { ... }
}

// ---- src/web/pages/SearchResultsPage.ts ----
import UIActions from "../../support/playwright/actions/UIActions";
import Assert from "../../support/playwright/asserts/Assert";
import Constants from "../constants/Constants";
export default class SearchResultsPage {
    constructor(private web: UIActions) { ... }
    private SEARCH_RESULT_PRODUCT_TEXT = ".product-thumb .title a";
    private SEARCH_MESSAGE_TEXT = ".entry-content.content-products p";
    public async verifySearchResult(product: string) { ... }
    public async verifyInvalidSearchMessage(message: string) { ... }
}
```

# STEP FILES (the project's other step definitions, bodies removed)
```ts
// ---- src/web/steps/SearchProductSteps.ts ----
import { Given, Then, When } from "@cucumber/cucumber";
import CommonPage from "../pages/CommonPage";
import SearchResultsPage from "../pages/SearchResultsPage";
When('the user searches for product {string}', async function (product: string) { ... });
Then('user should see {string} product displayed on search result', async function (product: string) { ... });
Then('user should see a search result message as {string}', async function (message: string) { ... });

// ---- src/api/steps/RESTAuthor.ts ----
import { Given, Then, When } from "@cucumber/cucumber";
import RequestHeader from "../../support/playwright/API/RequestHeader";
import RESTResponse from "../../support/playwright/API/RESTResponse";
import Assert from "../../support/playwright/asserts/Assert";
import StringUtil from "../../support/utils/StringUtil";
import Constants from "../constants/Constants";
function getHeader() { ... }
Given('user has access to Library Information System', async function () { ... });
When('user makes a request to retrieves all the Authors in the System', async function () { ... });
Then('user should get a status code {int}', async function (status: number) { ... });
Then('user should get list of Authors', async function () { ... });
When('user makes a request to retrieve an Author with id {int}', async function (id: number) { ... });
Then('user should get the author with id {int}', async function (id: number) { ... });

// ---- src/api/steps/RESTBook.ts ----
import { Given, Then, When } from "@cucumber/cucumber";
import RequestHeader from "../../support/playwright/API/RequestHeader";
import RESTRequest from "../../support/playwright/API/RESTRequest";
import RESTResponse from "../../support/playwright/API/RESTResponse";
import Assert from "../../support/playwright/asserts/Assert";
import StringUtil from "../../support/utils/StringUtil";
import Constants from "../constants/Constants";
function getHeader() { ... }
When('user makes a request to retrieves all the Books in the System', async function () { ... });
Then('user should get list of Books', async function () { ... });
When('user makes a request to retrieve an Book with id {int}', async function (id: number) { ... });
Then('user should get the Book with id {int}', async function (id: number) { ... });
When('user adds a book with details {string}, {string}, {int}, {string}, {int}, {string}, {int}, {string}, {string}',
    async function (bookName: string, available: string, genreId: number, genreName: string, authorID: number,
        authorName: string, age: number, dateAdded: string, dateAddedIso: string) { ... });
Then('user should be able to added Book {string}, {string}, {int}, {int}, {string}',
    async function (bookName: string, available: string, genreId: number, authorID: number, dateAddedIso: string) { ... });
Then('user deletes the book that was added', async function () { ... });
Then('user should see that book details {string}, {string}, {int}, {int}, {string} are updated', async function (bookName: string, available: string, genreId: number, authorID: number, dateAddedIso: string) { ... });
Then('user searches for books within date range {string} to {string}',
    async function (startDateIso: string, endDateIso: string) { ... });
Then('user updates the book that was added {string}, {int}, {int}', async function (available: string, genreId: number, authorID: number) { ... });
Then('user should see book in search result with details {string}, {string}, {int}, {int}, {string}', async function (bookName: string, available: string, genreId: number, authorID: number, dateAddedIso: string) { ... });

// ---- src/api/steps/SOAPCalculator.ts ----
import { Then, When } from "@cucumber/cucumber";
import { ICreateAttachment } from "@cucumber/cucumber/lib/runtime/attachment_manager";
import RequestHeader from "../../support/playwright/API/RequestHeader";
import SOAPRequest from "../../support/playwright/API/SOAPRequest";
import SOAPResponse from "../../support/playwright/API/SOAPResponse";
import Assert from "../../support/playwright/asserts/Assert";
import Constants from "../constants/Constants";
async function makePostRequest(attach: ICreateAttachment, soap: SOAPRequest, soapAction: string, operation: string,
    number1: number, number2: number) { ... }
async function validateResult(response: SOAPResponse, xpath: string, operation: string, result: string) { ... }
When('user adds two numbers {int} and {int} in the calculator', async function (number1: number, number2: number) { ... });
Then('user should get the result of addition as {string}', async function (result: string) { ... });
When('user subtracts two numbers {int} and {int} in the calculator', async function (number1: number, number2: number) { ... });
When('user multiplies two numbers {int} and {int} in the calculator', async function (number1: number, number2: number) { ... });
When('user divides two numbers {int} and {int} in the calculator', async function (number1: number, number2: number) { ... });
Then('user should get the result of subtraction as {string}', async function (result: string) { ... });
Then('user should get the result of multiplication as {string}', async function (result: string) { ... });
Then('user should get the result of division as {string}', async function (result: string) { ... });
```

# SCENARIO
```gherkin
@register
Feature: Scenarios related to register user

    Background:
        Given user is on home page

    @regression
    @sanity
    Scenario Outline: register a new user
        Given user navigate to registration page
        When the user enters the registration details "<firstName>", "<lastName>", "<email>", "<telephone>", "<password>", "<confirmPassword>", "<subscribe>" with a random 5-digit number substituted into the email, agrees to the privacy policy and clicks continue
        Then user should see a title message "Your Account Has Been Created!"
        Then user logs out of application
        Then user should see a title message "Account Logout"
        Examples:
            | firstName | lastName | email              | telephone  | password | confirmPassword | subscribe |
            | John      | Doe      | john_{0}@email.com | 9876543210 | test321  | test321         | yes       |
            | Jane      | Doe      | jane_{0}@email.com | 4321098765 | test123  | test123         | no        |
```
