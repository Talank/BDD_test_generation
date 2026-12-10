package com.znsio.teswiz.steps;

import com.znsio.teswiz.businessLayer.cryptoAPI.CryptoAPIBL;
import com.znsio.teswiz.context.SessionContext;
import com.znsio.teswiz.context.TestExecutionContext;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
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

    @When('<step 1>')
    public void iSendGETRequestForCrypto(String symbol) {
        LOGGER.info(System.out.printf("iSendGETRequestForCrypto - Symbol: '%s'", symbol));
        jsonResponse = new CryptoAPIBL().getDataUsingCryptoSymbol(symbol);
    }

    @Then('<step 2>')
    public void priceChangePercentageShouldBeLessThan(int maxPriceChangePercent) {
        LOGGER.info(System.out.printf("priceChangePercentageShouldBeLessThan - Max: '%d'", maxPriceChangePercent));
        new CryptoAPIBL().verifyPriceChangePercent(jsonResponse, maxPriceChangePercent);
    }
}
