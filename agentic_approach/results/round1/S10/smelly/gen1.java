package com.znsio.teswiz.steps;

import com.znsio.teswiz.businessLayer.cryptoAPI.CryptoAPIBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import kong.unirest.HttpResponse;
import kong.unirest.JsonNode;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

public class GeneratedSteps {
    private static final Logger LOGGER = LogManager.getLogger(GeneratedSteps.class.getName());
    private final TestExecutionContext context;
    private HttpResponse<JsonNode> jsonResponse;

    public GeneratedSteps() {
        context = SessionContext.getTestExecutionContext(Thread.currentThread().getId());
        LOGGER.info("context: " + context.getTestName());
    }

    @Given("I send GET request for crypto {string}")
    public void iSendGETRequestForCrypto(String symbol) {
        LOGGER.info(System.out.printf("iSendGETRequestForCrypto - Thread ID: %d - symbol: %s%n",
                Thread.currentThread().getId(), symbol));
        jsonResponse = new CryptoAPIBL().getDataUsingCryptoSymbol(symbol);
    }

    @Then("price change percentage should be less than {int}")
    public void priceChangePercentageShouldBeLessThan(int maxPriceChangePercent) {
        LOGGER.info(System.out.printf("priceChangePercentageShouldBeLessThan - Thread ID: %d - max: %d%n",
                Thread.currentThread().getId(), maxPriceChangePercent));
        new CryptoAPIBL().verifyPriceChangePercent(jsonResponse, maxPriceChangePercent);
    }
}
