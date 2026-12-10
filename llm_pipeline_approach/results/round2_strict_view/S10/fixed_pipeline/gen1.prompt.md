# ROLE
You write the cucumber-jvm step definitions for a Gherkin scenario in an existing project.
The scenario says what to test; your code wires each step to the project's existing code.

# RULES
1. Define every step of the scenario, Background included, and nothing else: one step definition per distinct step text.
2. Each step definition does what its step text says, no more and no less.
3. Call only code listed in PROJECT CODE, the Cucumber API, the Java standard library and the libraries the
   project already imports. Never invent a function, field, selector or URL.
4. Keep each step's text exactly as written. Values that vary become parameters: quoted text → {string},
   a number → {int} or {float}. In a Scenario Outline, match the values that Examples put in, not `<name>`.
5. Share values between steps the way the project does (fields, or objects injected through the constructor).
   The class is `GeneratedSteps`; use the package of the folder it is saved in.
6. Return one complete file in a single ```java block. It is saved as `src/test/java/com/znsio/teswiz/steps/GeneratedSteps.java`:
   write its imports relative to that path, in the style of STEP FILES.

# PROJECT CODE (declarations only)
```java
// ---- src/test/java/com/znsio/teswiz/runner/AppPathTest.java ----
package com.znsio.teswiz.runner;
import com.znsio.teswiz.exceptions.InvalidTestDataException;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import static org.junit.jupiter.api.Assertions.*;
public class AppPathTest {
    private static final Logger LOGGER = LogManager.getLogger(AppPathTest.class.getName());
    private static final String directoryPath = System.getProperty("user.dir") + File.separator + "temp" + File.separator + "unitTests" + File.separator + "sampleApps";
    private static final String fileName = "VodQA.apk";
    private static final String expectedAppPath = directoryPath + File.separator + fileName;
    private static final String appPathAsCorrectUrl = "https://github.com/anandbagmar/sampleAppsForNativeMobileAutomation/raw/main/VodQA.apk";
    private static final String appPathAsIncorrectUrl = "https://github.com/anandbagmar/sampleAppsForNativeMobileAutomation/ra/main/VodQA.apk";
    private static final String appPathAsCorrectFilePath = expectedAppPath;
    private static final String appPathAsIncorrectFilePath = System.getProperty("user.dir") + File.separator + "temp" + File.separator + "unitTests" + File.separator + "smleApps" + File.separator + fileName;
    @BeforeAll
    public static void setupBefore() { ... }
    @Test
    void givenIncorrectUrl_WhenDirectoryAndFileDoNotExist_ThenIOExceptionOccurWhileTryingToDownloadFile() { ... }
    @Test
    void givenIncorrectUrl_WhenDirectoryExistAndFileDoNotExist_ThenIOExceptionOccurWhileTryingToDownloadFile() { ... }
    @Test
    void givenIncorrectUrl_WhenDirectoryAndFileBothExist_ThenFileIsReadable() { ... }
    @Test
    void givenCorrectUrl_WhenDirectoryAndFileDoNotExist_ThenCreateDirectoryAndDownloadFile() { ... }
    @Test
    void givenCorrectUrl_WhenDirectoryExistButFileDoNotExist_ThenDownloadFile() { ... }
    @Test
    void givenCorrectUrl_WhenDirectoryAndFileAlreadyExist_ThenDoNotDownloadFile() { ... }
    @Test
    void givenIncorrectFilePath_WhenDirectoryAndFileDoNotExist_ThenFileIsNotReadable() { ... }
    @Test
    void givenIncorrectFilePath_WhenDirectoryExistButFileDoNotExist_ThenFileIsNotReadable() { ... }
    @Test
    void givenIncorrectFilePath_WhenDirectoryAndFileExist_ThenFileIsNotReadable() { ... }
    @Test
    void givenCorrectFilePath_WhenDirectoryAndFileDoNotExist_ThenFileIsNotReadable() { ... }
    @Test
    void givenCorrectFilePath_WhenDirectoryExistButFileDoNotExist_ThenFileIsNotReadable() { ... }
    @Test
    void givenCorrectFilePath_WhenDirectoryAndFileAlreadyExist_ThenFileIsReadable() { ... }
    private void deleteFile(String filePath) { ... }
    private void deleteDirectoryUsedForUnitTests() { ... }
    private void createDirectoryUsedForUnitTests() { ... }
}

// ---- src/test/java/com/znsio/teswiz/runner/SetupTest.java ----
package com.znsio.teswiz.runner;
import com.znsio.teswiz.entities.APPLITOOLS;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import java.util.Map;
import static org.assertj.core.api.Assertions.assertThat;
class SetupTest {
    private static final Logger LOGGER = LogManager.getLogger(BrowserStackDeviceFilterTest.class.getName());
    private static final String configFilePath = "./configs/ajio/ajio_local_android_config.properties";
    @BeforeAll
    public static void setupBefore() { ... }
    @BeforeEach
    public void beforeMethod() { ... }
    @Test
    void checkNoApplitoolsProxyKey() { ... }
    @Test
    void checkWithApplitoolsProxyKeyInConfig() { ... }
    @Test
    void checkWithInvalidApplitoolsProxyKeyInConfig() { ... }
    @Test
    void checkWithEmptyApplitoolsProxyKeyInConfig() { ... }
    @Test
    void checkInvalidApplitoolsProxyKey() { ... }
    @Test
    void checkValidApplitoolsProxyKey() { ... }
    @Test
    void checkInvalidApplitoolsProxyKeyOverridingConfig() { ... }
    @Test
    void checkValidApplitoolsProxyKeyOverridingConfig() { ... }
}

// ---- src/test/java/com/znsio/teswiz/PublicStaticMethodsTest.java ----
package com.znsio.teswiz;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.runner.*;
import com.znsio.teswiz.services.UnirestService;
import com.znsio.teswiz.tools.*;
import io.cucumber.java.Scenario;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import java.io.File;
import java.util.HashMap;
class PublicStaticMethodsTest {
    private static final Logger LOGGER = LogManager.getLogger(PublicStaticMethodsTest.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    PublicStaticMethodsTest(String userPersona, Platform forPlatform) { ... }
    private void teswizPublicStaticMethodsCheck() { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/ajio/SearchBL.java ----
package com.znsio.teswiz.businessLayer.ajio;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.ajio.CartScreen;
import com.znsio.teswiz.screen.ajio.HomeScreen;
import com.znsio.teswiz.screen.ajio.ProductScreen;
import com.znsio.teswiz.screen.ajio.SearchScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import java.util.Map;
import static org.assertj.core.api.Assertions.assertThat;
public class SearchBL {
    private static final Logger LOGGER = LogManager.getLogger(SearchBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public SearchBL(String userPersona, Platform forPlatform) { ... }
    public SearchBL() { ... }
    public SearchBL searchProduct(Map searchData) { ... }
    public SearchBL prepareCart() { ... }
    public SearchBL verifyCart() { ... }
    public ProductBL selectFirstItem(String userPersona) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/cryptoAPI/CryptoAPIBL.java ----
package com.znsio.teswiz.businessLayer.cryptoAPI;
import kong.unirest.HttpResponse;
import kong.unirest.JsonNode;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import static org.assertj.core.api.Assertions.assertThat;
public class CryptoAPIBL {
    private static final Logger LOGGER = LogManager.getLogger(CryptoAPIBL.class.getName());
    public CryptoAPIBL verifypriceChange(HttpResponse<JsonNode> jsonResponse, int maxPriceChange) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/interactiveCalculatorCLI/InteractiveCalculatorCLIBL.java ----
package com.znsio.teswiz.businessLayer.interactiveCalculatorCLI;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.entities.TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.tools.cmd.AsyncCommandLineExecutor;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import org.jetbrains.annotations.NotNull;
import static org.assertj.core.api.Assertions.assertThat;
public class InteractiveCalculatorCLIBL {
    private static final Logger LOGGER = LogManager.getLogger(InteractiveCalculatorCLIBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public InteractiveCalculatorCLIBL() { ... }
    public InteractiveCalculatorCLIBL launchInteractiveCLIForCalculator() { ... }
    public InteractiveCalculatorCLIBL add(int number1, int number2) { ... }
    public InteractiveCalculatorCLIBL subtract(int number1, int number2) { ... }
    public InteractiveCalculatorCLIBL seeInvalidMessages() { ... }
    public InteractiveCalculatorCLIBL closeCalculatorCLI() { ... }
    private @NotNull String runCommand(String command, int timeoutInSeconds) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/vodqa/VodqaBL.java ----
package com.znsio.teswiz.businessLayer.vodqa;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.vodqa.DragAndDropScreen;
import com.znsio.teswiz.screen.vodqa.VodqaScreen;
import com.znsio.teswiz.screen.vodqa.WebViewScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import org.openqa.selenium.Dimension;
import static org.assertj.core.api.Assertions.assertThat;
public class VodqaBL {
    private static final Logger LOGGER = LogManager.getLogger(VodqaBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public VodqaBL(String userPersona, Platform forPlatform) { ... }
    public VodqaBL() { ... }
    public VodqaBL login() { ... }
    public VodqaBL scrollFromOneElementPointToAnother() { ... }
    public VodqaBL verifySwipe(String elementText) { ... }
    public VodqaBL selectScreenAndSwipeByPassingPercentageAttributes(int atPercentScreenHeight, int fromPercentScreenWidth, int toPercentScreenWidth, String screenName) { ... }
    public VodqaBL scrollDownByScreenSizeOnVerticalSwipingScreen() { ... }
    public VodqaBL tapInTheMiddleOfTheScreen() { ... }
    public VodqaBL verifyUserMoveToNextPage(String pageHeading) { ... }
    public VodqaBL enterAndVerifyLoginOptionUnderWebViewSection() { ... }
    public VodqaBL enterIntoNativeViewSection() { ... }
    public VodqaBL verifyAppWorksInBackground(int time) { ... }
    public VodqaBL isElementWithTextVisible(String elementText) { ... }
    public VodqaBL scrollVerticallyByPercentageOnVerticalSwipingScreen(int fromPercentHeight, int toPercentHeight, int percentWidth) { ... }
    public VodqaBL dragAndDropElement() { ... }
    public VodqaBL isMessageDisplayedOnTheScreen(String displayedMessage) { ... }
    public VodqaBL doubleTapOnAnElement() { ... }
    public VodqaBL longPressOnElement() { ... }
    public VodqaBL verifyLongPressedPopup() { ... }
    public VodqaBL pinchAndZoomInOnAnElement() { ... }
    public VodqaBL pinchAndZoomOutOnAnElement() { ... }
    public VodqaBL performMultiTouchForBothSilders(float sliderValue) { ... }
}

// ---- src/test/java/com/znsio/teswiz/screen/ajio/HomeScreen.java ----
package com.znsio.teswiz.screen.ajio;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.runner.Driver;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.runner.Visual;
import com.znsio.teswiz.screen.android.ajio.HomeScreenAndroid;
import com.znsio.teswiz.screen.ios.ajio.HomeScreenIOS;
import org.apache.commons.lang3.NotImplementedException;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import java.util.Map;
public abstract class HomeScreen {
    private static final String SCREEN_NAME = HomeScreen.class.getSimpleName();
    private static final Logger LOGGER = LogManager.getLogger(SCREEN_NAME);
    public static HomeScreen get() { ... }
    public abstract SearchScreen searchByImage();
    public abstract HomeScreen attachFileToDevice(Map imageData);
    public abstract HomeScreen goToMenu();
    public abstract SearchScreen selectProductFromCategory(String product, String category, String gender);
    public abstract ProductScreen searchForTheProduct(String productName);
    public abstract HomeScreen clickOnAllowToSendNotifications();
    public abstract HomeScreen clickOnAllowLocation();
    public abstract HomeScreen clickOnAllowLocationWhileUsingApp();
    public abstract HomeScreen relaunchApplication();
}

// ---- src/test/java/com/znsio/teswiz/screen/ios/ajio/HomeScreenIOS.java ----
package com.znsio.teswiz.screen.ios.ajio;
import com.znsio.teswiz.runner.Driver;
import com.znsio.teswiz.runner.Visual;
import com.znsio.teswiz.screen.ajio.HomeScreen;
import com.znsio.teswiz.screen.ajio.ProductScreen;
import com.znsio.teswiz.screen.ajio.SearchScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import java.util.Map;
import static com.znsio.teswiz.tools.Wait.waitFor;
public class HomeScreenIOS
        extends HomeScreen {
    private static final String SCREEN_NAME = HomeScreenIOS.class.getSimpleName();
    private static final Logger LOGGER = LogManager.getLogger(SCREEN_NAME);
    private static final By byStartSearchBoxId = By.id("Home_Search_Label");
    private static final By byUploadPhotoButtonId = By.id("Upload a Photo");
    private static final By byImageId = By.xpath("//XCUIElementTypeImage[contains(@name,'Photo, October 10')]");
    private static final By bySearchBoxId = By.id("Home_Search_Label");
    private static final By bySearchFieldId = By.id("search_searchController_searchField");
    private static final By byAllowNotificationsId = By.id("Allow");
    private static final By byAllowLocationId = By.xpath("//XCUIElementTypeButton[@name='Home_local_localBtn']");
    private static final By byAllowLocationWhileUsingAppId = By.id("Allow While Using App");
    private final Driver driver;
    private final Visual visually;
    public HomeScreenIOS(Driver driver, Visual visually) { ... }
    @Override
    public SearchScreen searchByImage() { ... }
    @Override
    public HomeScreen attachFileToDevice(Map imageData) { ... }
    @Override
    public HomeScreen goToMenu() { ... }
    @Override
    public SearchScreen selectProductFromCategory(String product, String category, String gender) { ... }
    @Override
    public ProductScreen searchForTheProduct(String productName) { ... }
    @Override
    public HomeScreen clickOnAllowToSendNotifications() { ... }
    @Override
    public HomeScreen clickOnAllowLocation() { ... }
    @Override
    public HomeScreen clickOnAllowLocationWhileUsingApp() { ... }
    @Override
    public HomeScreen relaunchApplication() { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/RunTestCukes.java ----
package com.znsio.teswiz.steps;
import com.applitools.eyes.selenium.BrowserType;
import com.applitools.eyes.selenium.Configuration;
import com.applitools.eyes.visualgrid.model.DeviceName;
import com.applitools.eyes.visualgrid.model.ScreenOrientation;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.APPLITOOLS;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.entities.TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.tools.HeartBeat;
import com.znsio.teswiz.tools.JsonPrettyPrinter;
import com.znsio.teswiz.tools.ReportPortalLogger;
import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import io.cucumber.testng.AbstractTestNGCucumberTests;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.Assertions;
import org.testng.annotations.DataProvider;
import java.util.HashMap;
public class RunTestCukes
        extends AbstractTestNGCucumberTests {
    private static final Logger LOGGER = LogManager.getLogger(RunTestCukes.class.getName());
    private final TestExecutionContext context;
    public RunTestCukes() { ... }
    @Override
    @DataProvider(parallel = true)
    public Object[][] scenarios() { ... }
    @Before
    public void beforeTestScenario(Scenario scenario) { ... }
    @After
    public void afterTestScenario(Scenario scenario) { ... }
    private void addApplitoolsUFGConfigurationToContext() { ... }
    private void isEnvironmentHealthy(String testName, String healthCheckUrl) { ... }
    private void closeHeartBeatThreads() { ... }
}

// ---- src/test/java/com/znsio/teswiz/tools/FileUtilsTest.java ----
package com.znsio.teswiz.tools;
import com.znsio.teswiz.exceptions.InvalidTestDataException;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class FileUtilsTest {
    private static final Logger LOGGER = LogManager.getLogger(FileUtilsTest.class.getName());
    private File tempDir;
    @BeforeAll
    void setup() throws IOException { ... }
    @Test
    void createDirectory_shouldCreateNewDirectory() { ... }
    @Test
    void createDirectory_shouldReturnExistingDirectory() { ... }
    @Test
    void createDirectory_shouldThrowExceptionForNullPath() { ... }
    @Test
    void createDirectory_shouldThrowExceptionForEmptyPath() { ... }
    @Test
    void createDirectory_shouldThrowIfPathIsAFile() throws IOException { ... }
    @Test
    void createDirectoryIn_shouldCreateChildInExistingParent() { ... }
    @Test
    void createDirectoryIn_shouldThrowIfParentIsInvalid() { ... }
    @Test
    void createDirectoryIn_shouldThrowIfChildIsInvalid() { ... }
    @Test
    void copyFile_copiesContentSuccessfully() throws IOException { ... }
    @Test
    void copyFile_shouldLogWarningIfSourceNotFound() { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/ajio/HomeBL.java ----
package com.znsio.teswiz.businessLayer.ajio;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.ajio.HomeScreen;
import com.znsio.teswiz.screen.ajio.SearchScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import static org.assertj.core.api.Assertions.assertThat;
public class HomeBL {
    private static final Logger LOGGER = LogManager.getLogger(HomeBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public HomeBL(String userPersona, Platform forPlatform) { ... }
    public HomeBL() { ... }
    public HomeBL openProduct(String product, String category, String gender) { ... }
    public HomeBL handlePopups() { ... }
    public SearchBL searchProduct(String productName) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/ajio/ProductBL.java ----
package com.znsio.teswiz.businessLayer.ajio;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.ajio.CartScreen;
import com.znsio.teswiz.screen.ajio.ProductScreen;
import com.znsio.teswiz.screen.ajio.SearchScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import static org.assertj.core.api.Assertions.assertThat;
public class ProductBL {
    private static final Logger LOGGER = LogManager.getLogger(ProductBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public ProductBL(String userPersona, Platform forPlatform) { ... }
    public ProductBL() { ... }
    public ProductBL selectTheFirstResultFromList() { ... }
    public ProductBL flickAndViewImages() { ... }
    public ProductBL addItemToCart(String userPersona) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/autoscroll/AutoScrollBL.java ----
package com.znsio.teswiz.businessLayer.autoscroll;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Direction;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.autoscroll.AutoScrollScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import static org.assertj.core.api.Assertions.assertThat;
public class AutoScrollBL {
    private static final Logger LOGGER = LogManager.getLogger(AutoScrollBL.class.getName());
    private final TestExecutionContext context;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public AutoScrollBL(String userPersona, Platform forPlatform) { ... }
    public AutoScrollBL goToDropdownWindow() { ... }
    public AutoScrollBL verifyScrollInDynamicLayerFunctionality(Direction direction) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/calculator/CalculatorBL.java ----
package com.znsio.teswiz.businessLayer.calculator;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.ScreenShotScreen;
import com.znsio.teswiz.screen.calculator.CalculatorScreen;
import com.znsio.teswiz.screen.calculator.NewCalculatorScreen;
import com.znsio.teswiz.tools.cmd.CommandLineExecutor;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
public class CalculatorBL {
    private static final Logger LOGGER = LogManager.getLogger(CalculatorBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public CalculatorBL(String userPersona, Platform forPlatform) { ... }
    public CalculatorBL() { ... }
    public CalculatorBL startCalculator() { ... }
    public CalculatorBL startNewCalculator() { ... }
    public CalculatorBL selectNumber(String number) { ... }
    public CalculatorBL selectNumberInNewCalculator(String number) { ... }
    public CalculatorBL pressOperation(String operation) { ... }
    public CalculatorBL pressOperationInNewCalculator(String operation) { ... }
    public CalculatorBL switchBackToCalculator() { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/confengine/ConfEngineBL.java ----
package com.znsio.teswiz.businessLayer.confengine;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.confengine.ConfEngineLandingScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
public class ConfEngineBL {
    private static final Logger LOGGER = LogManager.getLogger(ConfEngineBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public ConfEngineBL(String userPersona, Platform forPlatform) { ... }
    public ConfEngineBL() { ... }
    public ConfEngineBL seeListOfConferences() { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/dineout/DineoutSearchBL.java ----
package com.znsio.teswiz.businessLayer.dineout;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.dineout.DineoutLandingScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
public class DineoutSearchBL {
    private static final Logger LOGGER = LogManager.getLogger(DineoutSearchBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public DineoutSearchBL(String userPersona, Platform forPlatform) { ... }
    public DineoutSearchBL() { ... }
    public DineoutSearchBL selectCity(String city) { ... }
    public DineoutSearchBL searchForCusine(String cusine) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/duckduckgo/DuckDuckGoBL.java ----
package com.znsio.teswiz.businessLayer.duckduckgo;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.duckduckgo.DuckDuckGoScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import static org.assertj.core.api.Assertions.assertThat;
public class DuckDuckGoBL {
    private static final Logger LOGGER = LogManager.getLogger(DuckDuckGoBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public DuckDuckGoBL(String userPersona, Platform forPlatform) { ... }
    public DuckDuckGoBL() { ... }
    public DuckDuckGoBL launchBrowser() { ... }
    public DuckDuckGoBL cancelChangingDefaultBrowserPopUp() { ... }
    public DuckDuckGoBL switchToWebViewAndCheckDefaultText() { ... }
    public DuckDuckGoBL swithToNativeContextAndGoToTeswiz() { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/googlesearch/SearchResultsBL.java ----
package com.znsio.teswiz.businessLayer.googlesearch;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.runner.Runner;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
public class SearchResultsBL {
    private static final Logger LOGGER = LogManager.getLogger(SearchResultsBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public SearchResultsBL(String userPersona, Platform forPlatform) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/heartbeat/HeartBeatBL.java ----
package com.znsio.teswiz.businessLayer.heartbeat;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.exceptions.InvalidTestDataException;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.tools.HeartBeat;
import com.znsio.teswiz.tools.ReportPortalLogger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import java.util.HashMap;
import static com.znsio.teswiz.tools.Wait.waitFor;
import static org.assertj.core.api.Assertions.assertThat;
public class HeartBeatBL {
    private static final Logger LOGGER = LogManager.getLogger(HeartBeatBL.class.getName());
    private final TestExecutionContext context;
    public HeartBeatBL() { ... }
    public HeartBeatBL startHeatBeat(String userPersona) { ... }
    private HashMap<String, HeartBeat> getHeartbeatHashMap() { ... }
    public HeartBeatBL seeHeartBeatFor(String userPersona) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/helloWorld/HelloWorldBL.java ----
package com.znsio.teswiz.businessLayer.helloWorld;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.helloWorld.HelloWorldScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
public class HelloWorldBL {
    private static final Logger LOGGER = LogManager.getLogger(HelloWorldBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public HelloWorldBL(String userPersona, Platform forPlatform) { ... }
    public HelloWorldBL() { ... }
    public HelloWorldBL randomNumberGenerator(String numberOfTimes) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/indigo/FlightResultsBL.java ----
package com.znsio.teswiz.businessLayer.indigo;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
public class FlightResultsBL {
    private static final Logger LOGGER = LogManager.getLogger(FlightResultsBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public FlightResultsBL(String userPersona, Platform forPlatform) { ... }
    public FlightResultsBL() { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/indigo/GiftVoucherBL.java ----
package com.znsio.teswiz.businessLayer.indigo;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.indigo.IndigoGiftVouchersScreen;
import com.znsio.teswiz.screen.indigo.IndigoHomeScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import static org.assertj.core.api.Assertions.assertThat;
public class GiftVoucherBL {
    private static final Logger LOGGER = LogManager.getLogger(GiftVoucherBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public GiftVoucherBL(String userPersona, Platform forPlatform) { ... }
    public GiftVoucherBL() { ... }
    private GiftVoucherBL selectWithoutPersonalise(String numberOfGiftVouchersToPurchase,
                                                   String denomination) { ... }
    public GiftVoucherBL selectGiftVoucher(String numberOfGiftVouchersToPurchase,
                                           String denomination) { ... }
    public GiftVoucherBL selectGiftVoucherAndPersonalise(String numberOfGiftVouchersToPurchase,
                                                         String denomination, String forWhom,
                                                         String customMessage) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/indigo/IndigoBL.java ----
package com.znsio.teswiz.businessLayer.indigo;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.indigo.IndigoHomeScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
public class IndigoBL {
    private static final Logger LOGGER = LogManager.getLogger(IndigoBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public IndigoBL(String userPersona, Platform forPlatform) { ... }
    public IndigoBL() { ... }
    public FlightResultsBL searchForTicket(String journeyType, String from, String destination,
                                           String numberOfAdults) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/jiocinema/JioCinemaBL.java ----
package com.znsio.teswiz.businessLayer.jiocinema;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Direction;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.jiocinema.JioCinemaScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import static org.assertj.core.api.Assertions.assertThat;
public class JioCinemaBL {
    private static final Logger LOGGER = LogManager.getLogger(JioCinemaBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public JioCinemaBL(String userPersona, Platform forPlatform) { ... }
    public JioCinemaBL swipeRightOnTrendingInIndiaSection() { ... }
    public JioCinemaBL swipeLeftOnTrendingInIndiaSection() { ... }
    public JioCinemaBL scrollTillTrendingInIndiaSection() { ... }
    public JioCinemaBL swipeMovieTrendingInIndiaSection(Direction direction, int movieNumberOnScreen) { ... }
    public JioCinemaBL verifyMovieNumberVisibleOnScreen(int movieNumberOnScreen) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/jiomeet/AuthBL.java ----
package com.znsio.teswiz.businessLayer.jiomeet;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.jiomeet.SignInScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import java.util.Map;
import static org.assertj.core.api.Assertions.assertThat;
public class AuthBL {
    private static final Logger LOGGER = LogManager.getLogger(AuthBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public AuthBL(String userPersona, Platform forPlatform) { ... }
    public AuthBL() { ... }
    public InAMeetingBL signInAndStartMeeting(Map userPersona) { ... }
    public LandingBL signIn(Map userDetails) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/jiomeet/InAMeetingBL.java ----
package com.znsio.teswiz.businessLayer.jiomeet;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.jiomeet.InAMeetingScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import static org.assertj.core.api.Assertions.assertThat;
public class InAMeetingBL {
    private static final Logger LOGGER = LogManager.getLogger(InAMeetingBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public InAMeetingBL(String userPersona, Platform forPlatform) { ... }
    public InAMeetingBL() { ... }
    public InAMeetingBL unmuteMyself() { ... }
    public InAMeetingBL muteMyself() { ... }
    public InAMeetingBL openNotificationFromNotificationBar() { ... }
    public InAMeetingBL verifyMeetingOpenedInJioMeetApplication() { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/jiomeet/JoinAMeetingBL.java ----
package com.znsio.teswiz.businessLayer.jiomeet;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.jiomeet.SignInScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import static org.assertj.core.api.Assertions.assertThat;
public class JoinAMeetingBL {
    private static final Logger LOGGER = LogManager.getLogger(JoinAMeetingBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public JoinAMeetingBL(String userPersona, Platform forPlatform) { ... }
    public JoinAMeetingBL() { ... }
    public InAMeetingBL joinMeeting(String meetingId, String meetingPassword) { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/jiomeet/LandingBL.java ----
package com.znsio.teswiz.businessLayer.jiomeet;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.jiomeet.InAMeetingScreen;
import com.znsio.teswiz.screen.jiomeet.LandingScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
import static org.assertj.core.api.Assertions.assertThat;
public class LandingBL {
    private static final Logger LOGGER = LogManager.getLogger(LandingBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public LandingBL(String userPersona, Platform forPlatform) { ... }
    public LandingBL() { ... }
    public InAMeetingBL startInstantMeeting() { ... }
}

// ---- src/test/java/com/znsio/teswiz/businessLayer/notepad/NotepadBL.java ----
package com.znsio.teswiz.businessLayer.notepad;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.screen.ScreenShotScreen;
import com.znsio.teswiz.screen.notepad.NotepadScreen;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.assertj.core.api.SoftAssertions;
public class NotepadBL {
    private static final Logger LOGGER = LogManager.getLogger(NotepadBL.class.getName());
    private final TestExecutionContext context;
    private final SoftAssertions softly;
    private final String currentUserPersona;
    private final Platform currentPlatform;
    public NotepadBL() { ... }
    public NotepadBL(String userPersona, Platform forPlatform) { ... }
    public NotepadBL verifyLaunched() { ... }
    public NotepadBL typeMessage(String message) { ... }
}
```

# STEP FILES (the project's other step definitions, bodies removed)
```java
// ---- src/test/java/com/znsio/teswiz/steps/AjioSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.ajio.HomeBL;
import com.znsio.teswiz.businessLayer.ajio.ProductBL;
import com.znsio.teswiz.businessLayer.ajio.SearchBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class AjioSteps {
    private static final Logger LOGGER = LogManager.getLogger(AjioSteps.class.getName());
    private final TestExecutionContext context;
    public AjioSteps() { ... }
    @Given("I search for products using {string}")
    public void iSearchForProductsUsing(String searchtype) { ... }
    @When("I add the product to the cart")
    public void iAddTheProductToTheCart() { ... }
    @Then("I should see the product in the cart")
    public void iShouldSeeTheProductInTheCart() { ... }
    @Given("I open {string} from {string} section for {string}")
    public void iOpenShirtsSectionForMen(String product, String category, String gender) { ... }
    @When("I select the first result")
    public void iSelectTheFirstResult() { ... }
    @Then("I should be able to perform flick and view images")
    public void iShouldBeAbleToPerformFlickAndViewImages() { ... }
    @Given("{string} search {string} item on {string}")
    public void searchItemOn(String userPersona, String product, String onPlatform) { ... }
    @When("{string} select first item")
    public void selectFirstItem(String userPersona) { ... }
    @Then("{string} add item to cart")
    public void addItemToCart(String userPersona) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/AppLaunchSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.json.JSONObject;
import java.util.Locale;
public class AppLaunchSteps {
    private static final Logger LOGGER = LogManager.getLogger(AppLaunchSteps.class.getName());
    private final TestExecutionContext context;
    public AppLaunchSteps() { ... }
    @Given("{string} start {string}")
    public void startOn(String userPersona, String appName) { ... }
    @And("{string} starts {string} on {string}")
    public void startsOn(String userPersona, String appName, String browserName) { ... }
    private String evaluateBrowserType(String browserName) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/AutoScrollSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.autoscroll.AutoScrollBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Direction;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class AutoScrollSteps {
    private static final Logger LOGGER = LogManager.getLogger(AutoScrollSteps.class.getName());
    private final TestExecutionContext context;
    public AutoScrollSteps() { ... }
    @Given("on landing page, I see the list of available apps in a dropdown list")
    public void onLandingPageISeeTheListOfAvailableAppsInADropdownList() { ... }
    @Then("I should be able to scroll {string} in dynamic layer")
    public void iShouldBeAbleToScrollInDynamicLayer(String direction) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/CalculatorSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.calculator.CalculatorBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import static com.znsio.teswiz.tools.Wait.waitFor;
public class CalculatorSteps {
    private static final Logger LOGGER = LogManager.getLogger(CalculatorSteps.class.getName());
    private final TestExecutionContext context;
    public CalculatorSteps() { ... }
    @Given("I select {string}")
    public void iSelect(String number) { ... }
    @Given("I select {string} in the new calculator")
    public void iSelectInTheNewCalculator(String number) { ... }
    @And("{string} select {string}")
    public void select(String userPersona, String action) { ... }
    @When("I press {string}")
    public void iPress(String operation) { ... }
    @When("I press {string} in the new calculator")
    public void iPressInTheNewCalculator(String operation) { ... }
    @Then("I should see {string}")
    public void iShouldSee(String finalResult) { ... }
    @Given("I start the calculator")
    public void iStartTheCalculator() { ... }
    @Given("I start the new calculator")
    public void iStartTheNewCalculator() { ... }
    @And("{string} press {string}")
    public void press(String userPersona, String action) { ... }
    @Then("I switch back to the calculator")
    public void iSwitchBackToTheCalculator() { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/ConfEngineSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.confengine.ConfEngineBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.Given;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class ConfEngineSteps {
    private static final Logger LOGGER = LogManager.getLogger(ConfEngineSteps.class.getName());
    private final TestExecutionContext context;
    public ConfEngineSteps() { ... }
    @Given("I see the list of conferences")
    public void iSeeTheListOfConferences() { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/CryptoAPISteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.cryptoAPI.CryptoAPIBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import io.cucumber.java.en.Then;
import kong.unirest.HttpResponse;
import kong.unirest.JsonNode;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class CryptoAPISteps {
    private HttpResponse<JsonNode> jsonResponse;
    private static final Logger LOGGER = LogManager.getLogger(CryptoAPISteps.class.getName());
    private final TestExecutionContext context;
    public CryptoAPISteps() { ... }
    @Then("price change should be less than {int}")
    public void iVerifyPriceChangeIsLessThan(int maxPriceChange) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/DineoutSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.dineout.DineoutSearchBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class DineoutSteps {
    private static final Logger LOGGER = LogManager.getLogger(IndigoSteps.class.getName());
    private final TestExecutionContext context;
    public DineoutSteps() { ... }
    @Given("I am in {string}")
    public void iAmIn(String city) { ... }
    @When("I search for {string} cuisine restaurants")
    public void iSearchForCuisineRestaurants(String cusine) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/DuckDuckGoSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.duckduckgo.DuckDuckGoBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class DuckDuckGoSteps {
    private static final Logger LOGGER = LogManager.getLogger(DuckDuckGoSteps.class.getName());
    private final TestExecutionContext context;
    public DuckDuckGoSteps() { ... }
    @Given("I launch the duckduckgo browser")
    public void iLaunchTheDuckduckgoBrowser() { ... }
    @When("I cancel changing the default browser")
    public void iCancelChangingTheDefaultBrowser() { ... }
    @Then("I can see the default text in the webview")
    public void iCanSeeTheDefaultTextInTheWebview() { ... }
    @And("I can switch back to the native view and enter the teswiz url")
    public void iCanSwitchBackToTheNativeViewAndEnterTheTeswizUrl() { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/FailingSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.failing.FailingBL;
import io.cucumber.java.en.Given;
public class FailingSteps {
    @Given("I softly fail {string}")
    public void iSoftlyFail(String randomString) { ... }
    @Given("I fail hard {string}")
    public void iFailHard(String randomString) { ... }
    @Given("I pass {string}")
    public void iPass(String randomString) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/GoogleSearchSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.googlesearch.GoogleSearchBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.Given;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import java.util.Locale;
public class GoogleSearchSteps {
    private static final Logger LOGGER = LogManager.getLogger(GoogleSearchSteps.class.getName());
    private final TestExecutionContext context;
    public GoogleSearchSteps() { ... }
    @Given("I search for {string} in {string}")
    public void iSearchFor(String searchText, String appName) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/HealthCheckSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.runner.Runner;
import com.znsio.teswiz.tools.OsUtils;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class HealthCheckSteps {
    private static final Logger LOGGER = LogManager.getLogger(AutoScrollSteps.class.getName());
    private final TestExecutionContext context;
    public HealthCheckSteps() { ... }
    @Given("I print my username")
    public void iPrintMyUsername() { ... }
    @Then("I see my current directory")
    public void iSeeMyCurrentDirectory() { ... }
    @Given("I print the current platform")
    public void iPrintTheCurrentPlatform() { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/HeartBeatSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.heartbeat.HeartBeatBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import io.cucumber.java.en.And;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import static com.znsio.teswiz.tools.Wait.waitFor;
public class HeartBeatSteps {
    private static final Logger LOGGER = LogManager.getLogger(HeartBeatSteps.class.getName());
    private final TestExecutionContext context;
    public HeartBeatSteps() { ... }
    @And("I can see the started heartbeat for {string}")
    public void iCanSeeTheStartedHeartbeatFor(String userPersona) { ... }
    @When("I start a heartbeat for {string}")
    public void iStartAHeartbeatFor(String userPersona) { ... }
    @And("I wait for {string} seconds")
    public void iWaitForSeconds(String waitForSeconds) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/HelloWorldSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.helloWorld.HelloWorldBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.Given;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class HelloWorldSteps {
    private static final Logger LOGGER = LogManager.getLogger(HelloWorldSteps.class.getName());
    private final TestExecutionContext context;
    public HelloWorldSteps() { ... }
    @Given("I make the number random {string} times")
    public void randomNumberGenerator(String numberOfTimes) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/IndigoSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.indigo.GiftVoucherBL;
import com.znsio.teswiz.businessLayer.indigo.IndigoBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.Given;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class IndigoSteps {
    private static final Logger LOGGER = LogManager.getLogger(IndigoSteps.class.getName());
    private final TestExecutionContext context;
    public IndigoSteps() { ... }
    @Given("I search for a {string} ticket from {string} to {string} for {string} adult passenger")
    public void iSearchForATicketFromToForPassenger(String journeyType, String from,
                                                    String destination, String numberOfAdults) { ... }
    @Given("I want to purchase {string} gift voucher of INR {string}")
    public void iWantToPurchaseGiftVoucherOfINR(String numberOfGiftVouchersToPurchase,
                                                String denomination) { ... }
    @Given("I want to personalize {string} gift voucher of INR {string} for {string} with message" +
           " {string}")
    public void iWantToPersonalizeGiftVoucherOfINRForWithMessage(
            String numberOfGiftVouchersToPurchase, String denomination, String forWhom,
            String customMessage) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/InteractiveCalculatorCLISteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.interactiveCalculatorCLI.InteractiveCalculatorCLIBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class InteractiveCalculatorCLISteps {
    private static final Logger LOGGER = LogManager.getLogger(InteractiveCalculatorCLISteps.class.getName());
    private final TestExecutionContext context;
    public InteractiveCalculatorCLISteps() { ... }
    @Given("I launch the interactive CLI for calculator")
    public void iLaunchTheInteractiveCLIForCalculator() { ... }
    @When("I add 2 numbers - {int} and {int}")
    public void iAddNumbersAnd(int number1, int number2) { ... }
    @And("I subtract 2 numbers - {int} and {int}")
    public void iSubtractNumbersAnd(int number1, int number2) { ... }
    @And("I see the invalid messages")
    public void iSeeTheInvalidMessages() { ... }
    @Then("I can close the interactive CLI for calculator")
    public void iCanCloseTheInteractiveCLIForCalculator() { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/JioCinemaSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.jiocinema.JioCinemaBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Direction;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class JioCinemaSteps {
    private static final Logger LOGGER = LogManager.getLogger(JioCinemaSteps.class.getName());
    private final TestExecutionContext context;
    public JioCinemaSteps() { ... }
    @Given("I navigate to jio Cinema application's home page")
    public void iNavigateToJioCinemaApplication() { ... }
    @When("I swipe right on tending in india section")
    public void iSwipeRightOnTrendingInIndiaSection() { ... }
    @When("I swipe left on tending in india section")
    public void iSwipeLeftOnTrendingInIndiaSection() { ... }
    @Then("I am able to view number {int} trending movie")
    public void iAmAbleToViewNumberTrendingCinema(int movieNumberOnScreen) { ... }
    @When("I swipe {string} trending no {int} on trending in india section")
    public void iSwipeTrendingNoOnTrendingInIndiaSection(String direction, int movieNumberOnScreen) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/JioMeetSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.jiomeet.AuthBL;
import com.znsio.teswiz.businessLayer.jiomeet.InAMeetingBL;
import com.znsio.teswiz.businessLayer.jiomeet.JoinAMeetingBL;
import com.znsio.teswiz.businessLayer.jiomeet.LandingBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.exceptions.InvalidTestDataException;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import java.util.Locale;
import java.util.Map;
public class JioMeetSteps {
    private static final Logger LOGGER = LogManager.getLogger(JioMeetSteps.class.getName());
    private final TestExecutionContext context;
    public JioMeetSteps() { ... }
    @Given("I sign in as a registered {string}")
    public void iSignInAsARegistered(String userSuffix) { ... }
    @And("I start an instant meeting")
    public void iStartAnInstantMeeting() { ... }
    @When("I Unmute myself")
    public void iUnmuteMyself() { ... }
    @Then("I should be able to Mute myself")
    public void iShouldBeAbleToMuteMyself() { ... }
    @Given("{string} logs-in and starts an instant meeting on {string}")
    public void logsInAndStartsAnInstantMeetingOn(String userPersona, String fromPlatform) { ... }
    @And("{string} joins the meeting from {string}")
    public void joinsTheMeetingFrom(String userPersona, String fromPlatform) { ... }
    @Given("{string} logs-in and starts an instant meeting in {string} on {string}")
    public void logsInAndStartsAnInstantMeetingInOn(String userPersona, String appName,
                                                    String platform) { ... }
    @And("{string} joins the meeting from {string} on {string}")
    public void joinsTheMeetingFromOn(String userPersona, String appName, String platform) { ... }
    @When("I open the JioMeet meeting notification from notification bar")
    public void iOpenTheNotificationFromNotificationBar() { ... }
    @Then("I should be able to go back to Meeting")
    public void iShouldBeAbleToGoBackToMeeting() { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.restUser.JsonPlaceHolderBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import kong.unirest.json.JSONObject;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class JsonPlaceHolderSteps {
    private static final Logger LOGGER = LogManager.getLogger(WeatherAPISteps.class.getName());
    private final TestExecutionContext context;
    private JSONObject jsonObject;
    private int statusCode;
    public JsonPlaceHolderSteps() { ... }
    @Given("I create a new post")
    public void iCreateAPost() { ... }
    @And("I modify title of the created post")
    public void iUpdateTitleOfThePost() { ... }
    @Then("the title of the post should be updated")
    public void verifyTitleUpdated() { ... }
    @When("I delete the modified post")
    public void iDeleteThePost() { ... }
    @Then("the post should be deleted successfully")
    public void thePostShouldBeDeletedSuccessfully() { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/PDFSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.pdfValidator.PDFValidatorBL;
import com.znsio.teswiz.businessLayer.theapp.AppBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import java.util.Arrays;
public class PDFSteps {
    private static final Logger LOGGER = LogManager.getLogger(PDFSteps.class.getName());
    private final TestExecutionContext context;
    public PDFSteps() { ... }
    @Given("I can validate the pdf document {string}")
    public void iCanValidateThePdfDocument(String pdfFileName) { ... }
    @Given("{string} go to Login")
    public void goToLogin(String userPersona) { ... }
    @Then("I validate all pages of the pdf document {string}")
    public void iValidateAllPagesOfThePdfDocument(String pdfFileName) { ... }
    @And("I validate page numbers {string} of the pdf document {string}")
    public void iValidatePageNumbersOfThePdfDocument(String pageNumbers, String pdfFileName) { ... }
    @Given("I validate the standalone pdf document {string}")
    public void iValidateTheStandalonePdfDocument(String pdfFileName) { ... }
    @And("I validate page numbers {string} of standalone pdf document {string}")
    public void iValidatePageNumbersOfStandalonePdfDocument(String pageNumbers, String pdfFileName) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/SearchSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.search.SearchBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class SearchSteps {
    private static final Logger LOGGER = LogManager.getLogger(SearchSteps.class.getName());
    private final TestExecutionContext context;
    public SearchSteps() { ... }
    @When("{string} searches for {string}")
    public void searchesFor(String userPersona, String searchFor) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/TheAppSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.heartbeat.HeartBeatBL;
import com.znsio.teswiz.businessLayer.theapp.AppBL;
import com.znsio.teswiz.businessLayer.theapp.ClipboardBL;
import com.znsio.teswiz.businessLayer.theapp.EchoBL;
import com.znsio.teswiz.businessLayer.theapp.FileUploadBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.Platform;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.entities.TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class TheAppSteps {
    private static final Logger LOGGER = LogManager.getLogger(TheAppSteps.class.getName());
    private final TestExecutionContext context;
    public TheAppSteps() { ... }
    @When("I login with invalid credentials - {string}, {string}")
    public void iLoginWithInvalidCredentials(String username, String password) { ... }
    @When("I go back")
    public void iGoBack() { ... }
    @Given("{string} login with invalid credentials - {string}, {string} on {string}")
    public void loginWithInvalidCredentialsOn(String userPersona, String username, String password,
                                              String onPlatform) { ... }
    @Then("I try to login again with invalid credentials - {string}, {string}")
    public void iTryToLoginAgainWithInvalidCredentials(String username, String password) { ... }
    @When("{string} login with invalid credentials - {string}, {string}")
    public void loginWithInvalidCredentials(String userPersona, String username, String password) { ... }
    @When("{string} login again with invalid credentials - {string}, {string}")
    public void loginAgainWithInvalidCredentials(String userPersona, String username,
                                                 String password) { ... }
    @Then("I can echo {string} in the message box")
    public void iCanEchoInTheMessageBox(String message) { ... }
    @Given("I start the app")
    public void iStartTheApp() { ... }
    @When("I set {string} in the clipboard")
    public void iSetInTheClipboard(String content) { ... }
    @Then("I can see the content saved in the clipboard")
    public void iCanSeeTheContentSavedInTheClipboard() { ... }
    @Given("I save {string} in the clipboard")
    public void iSaveInTheClipboard(String content) { ... }
    @Given("I am on file upload page")
    public void iAmOnFileUploadPage() { ... }
    @When("I upload the {string} file")
    public void iUploadTheFile(String file) { ... }
    @Then("File is uploaded successfully")
    public void fileIsUploadedSuccessfully() { ... }
    @When("{string} switch my role to {string}")
    public void switchMyRoleTo(String currentUserPersona, String newUserPersona) { ... }
    @Then("{string} can login again with invalid credentials - {string}, {string}")
    public void canLoginAgainWithInvalidCredentials(String userPersona, String username,
                                                    String password) { ... }
    @And("{string} login to TheApp with invalid credentials - {string}, " + "{string}")
    public void loginToTheAppWithInvalidCredentials(String userPersona, String username,
                                                    String password) { ... }
    @And("I login to the switched TheApp with invalid credentials - {string}, {string}")
    public void loginToTheSwitchedTheAppWithInvalidCredentials(String username, String password) { ... }
    @When("{string} changed to {string}")
    public void changedTo(String oldUserPersona, String newUserPersona) { ... }
    @When("I switch to theapp")
    public void iSwitchToTheapp() { ... }
    @And("I force stop theapp")
    public void iForce

// ---- src/test/java/com/znsio/teswiz/steps/VodQASteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.vodqa.VodqaBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class VodQASteps {
    private static final Logger LOGGER = LogManager.getLogger(VodQASteps.class.getName());
    private final TestExecutionContext context;
    public VodQASteps() { ... }
    @Given("I login to vodqa application using valid credentials")
    public void loginToApplication() { ... }
    @When("I scroll from one to another element point on vertical swiping screen")
    public void scrollToElement() { ... }
    @When("I tap in the middle of the screen")
    public void iTapInTheMiddleOfTheScreen() { ... }
    @Then("I am able to move from {string} page to next page")
    public void iAmAbleToMoveFromPageToNextPage(String pageHeading) { ... }
    @When("I scroll down by screen size on vertical swiping screen")
    public void iScrollDownByScreenSizeOnVerticalSwipingScreen() { ... }
    @Then("I am able to see element with text {string} on the screen")
    public void iAmAbleToSeeElementWithTextOnTheScreen(String elementText) { ... }
    @When("I swipe at {int} percent height from {int} percent width to {int} percent width on {string} screen")
    public void iSwipeAtPercentHeightFromPercentWidthToPercentWidthOnScreen(int atPercentileHeight, int fromPercentageWidth, int toPercentageWidth, String screenName) { ... }
    @Then("I am able to view hacker news login button inside web view section")
    public void iAmAbleToViewHackerNewsLoginButtonInsideWebViewSection() { ... }
    @And("I am able to view section header by navigating inside native view section")
    public void iAmAbleToViewSectionHeaderByNavigatingInsideNativeViewSection() { ... }
    @Then("App should work in background for {int} sec")
    public void appShouldWorkInBackgroundForDefinedTime(int time) { ... }
    @Then("Element text {string} should be visible")
    public void elementTextShouldBeVisible(String elementText) { ... }
    @When("I scroll vertically from {int} percent height to {int} percent height and {int} percent width")
    public void iScrollVerticallyFromPercentHeightToPercentHeightAndPercentWidth(int fromPercentHeight, int toPercentHeight, int percentWidth) { ... }
    @When("I long press on element")
    public void iLongPressOnElement() { ... }
    @Then("long pressed popup should be visible")
    public void longPressedPopupShouldBeVisible() { ... }
    @When("I drag the circle object to the drop target")
    public void iDragTheCircleObjectToDropTarget() { ... }
    @Then("I am able to view {string} message")
    public void iAmAbleToViewMessage(String displayedMessage) { ... }
    @Then("I should be able to double tap on an element")
    public void iShouldBeAbleToDoubleTapOnAnElement() { ... }
    @Then("I should be able to pinch and zoom in on an element")
    public void iShouldBeAbleToPinchAndZoomInOnAnElement() { ... }
    @And("I should be able to pinch and zoom out on an element")
    public void iShouldBeAbleToPinchAndZoomOutOnAnElement() { ... }
    @Then("I should be able set both sliders to value {float} by multi touch action")
    public void iShouldBeAbleSetBothSlidersToValueByMultiTouchAction(float setSliderValue) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/WeatherAPISteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.weatherAPI.WeatherAPIBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import kong.unirest.json.JSONObject;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class WeatherAPISteps {
    private JSONObject jsonObject;
    private static final Logger LOGGER = LogManager.getLogger(WeatherAPISteps.class.getName());
    private final TestExecutionContext context;
    private String latitude;
    private String longitude;
    public WeatherAPISteps() { ... }
    @Given("I send GET request with location coordinates")
    public void getRequestIsSentToTheWeatherAPIWithValidLatitudeAndLongitude() { ... }
    @Then("temperature of that location should be in range {int} and {int} C")
    public void weVerifyWeatherOfThatLocationInResponse(int lowerLimit, int upperLimit) { ... }
    @Given("I send GET request with location coordinates and invalid forecast days")
    public void iSendGETRequestWithValidLocationCoordinatesAndForecastDays() { ... }
    @Then("error message should be {string}")
    public void iVerifyErrorReason(String errorMessage) { ... }
    @Given("I send GET request with valid location coordinates {string} and {string}")
    public void iSendGETRequestWithValidLocationCoordinatesLatitudeAndLongitude(String latitude, String longitude) { ... }
    @Then("wind speed of that location should be in range {int} and {int} kmph")
    public void iVerifyWindSpeedOfThatLocationInRangeAndKmph(int lowerLimit, int upperLimit) { ... }
    @Given("I fetch location coordinates for {string}")
    public void iSendGETRequestWithCity(String city) { ... }
    @When("I fetch weather data for the location coordinates")
    public void iFetchLatitudeAndLongitudeUsingCityName() { ... }
    @Then("wind direction should be less than {int}")
    public void windDirectionShouldBeLessThan(int maxWindDirection) { ... }
}

// ---- src/test/java/com/znsio/teswiz/steps/WindowsSteps.java ----
package com.znsio.teswiz.steps;
import com.znsio.teswiz.businessLayer.notepad.NotepadBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import com.znsio.teswiz.entities.SAMPLE_TEST_CONTEXT;
import com.znsio.teswiz.runner.Drivers;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
public class WindowsSteps {
    private static final Logger LOGGER = LogManager.getLogger(WindowsSteps.class.getName());
    private final TestExecutionContext context;
    public WindowsSteps() { ... }
    @Given("I have launched Notepad application")
    public void iHaveLaunchedNotepadApplication() { ... }
    @Then("I should be able to type {string}")
    public void iShouldBeAbleToType(String message) { ... }
}
```

# SCENARIO
```gherkin
@cryptoAPI @api
Feature: Crypto-Currency data change
# CONFIG=./configs/api_local_config.properties TAG=cryptoAPI PLATFORM=api ./gradlew run

  @priceChangePercentage
  Scenario: Validate absolute price change percentage for BTC
    Given I send GET request for crypto "BTCUSDT"
    Then absolute price change percentage should be less than 20
```
