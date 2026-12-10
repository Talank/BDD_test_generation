package com.znsio.teswiz.steps;

import com.znsio.teswiz.businessLayer.cryptoAPI.CryptoAPIBL;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import kong.unirest.HttpResponse;
import kong.unirest.JsonNode;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

public class GeneratedSteps {
    private static final Logger LOGGER = LogManager.getLogger(GeneratedSteps.class.getName());
    private HttpResponse<JsonNode> jsonResponse;

    @Given("I send GET request for crypto {string}")
    public void iSendGETRequestForCrypto(String symbol) {
        LOGGER.info("iSendGETRequestForCrypto: '{}'", symbol);
        jsonResponse = new CryptoAPIBL().getDataUsingCryptoSymbol(symbol);
    }

    @Then("absolute price change in last 24 hrs should be less than {int}")
    public void absolutePriceChangeInLast24HrsShouldBeLessThan(int maxPriceChange) {
        LOGGER.info("absolutePriceChangeInLast24HrsShouldBeLessThan: '{}'", maxPriceChange);
        new CryptoAPIBL().verifypriceChange(jsonResponse, maxPriceChange);
    }
}
