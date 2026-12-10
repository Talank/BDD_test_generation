package com.znsio.teswiz.steps;

import com.znsio.teswiz.businessLayer.cryptoAPI.CryptoAPIBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import kong.unirest.HttpResponse;
import kong.unirest.JsonNode;
import kong.unirest.Unirest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

public class GeneratedSteps {
    private static final Logger LOGGER = LogManager.getLogger(GeneratedSteps.class.getName());
    private static final String CRYPTO_24HR_TICKER_URL = "https://api.binance.com/api/v3/ticker/24hr";
    private final TestExecutionContext context;
    private HttpResponse<JsonNode> jsonResponse;

    public GeneratedSteps() {
        context = SessionContext.getTestExecutionContext(Thread.currentThread().getId());
        LOGGER.info("context: " + context.getTestName());
    }

    @Given("I send GET request for crypto {string}")
    public void iSendGETRequestForCrypto(String cryptoSymbol) {
        LOGGER.info(System.out.printf("iSendGETRequestForCrypto - Symbol: '%s'", cryptoSymbol));
        jsonResponse = Unirest.get(CRYPTO_24HR_TICKER_URL)
                              .queryString("symbol", cryptoSymbol)
                              .asJson();
    }

    @Then("price change percentage should be less than {int}")
    public void priceChangePercentageShouldBeLessThan(int maxPriceChange) {
        LOGGER.info(System.out.printf("priceChangePercentageShouldBeLessThan - Max: '%d'", maxPriceChange));
        new CryptoAPIBL().verifypriceChange(jsonResponse, maxPriceChange);
    }
}
