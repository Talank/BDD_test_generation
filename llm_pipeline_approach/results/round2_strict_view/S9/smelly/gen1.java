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
    // Assumption: Binance public 24hr ticker endpoint (the scenario's symbols are Binance pairs).
    // Replace with the project's configured endpoint if one exists.
    private static final String CRYPTO_24HR_TICKER_URL = "https://api.binance.com/api/v3/ticker/24hr";
    private final TestExecutionContext context;
    private HttpResponse<JsonNode> jsonResponse;

    public GeneratedSteps() {
        long threadId = Thread.currentThread().getId();
        context = SessionContext.getTestExecutionContext(threadId);
        LOGGER.info("context: " + context.getTestName());
    }

    @Given("I send GET request for crypto {string}")
    public void iSendGETRequestForCrypto(String symbol) {
        LOGGER.info(System.out.printf("iSendGETRequestForCrypto - Symbol: '%s'", symbol));
        jsonResponse = Unirest.get(CRYPTO_24HR_TICKER_URL)
                              .queryString("symbol", symbol)
                              .asJson();
    }

    @Then("price change should be less than {int}")
    public void priceChangeShouldBeLessThan(int maxPriceChange) {
        LOGGER.info(System.out.printf("priceChangeShouldBeLessThan - Max price change: '%d'", maxPriceChange));
        new CryptoAPIBL().verifyPriceChangePercent(jsonResponse, maxPriceChange);
    }
}
