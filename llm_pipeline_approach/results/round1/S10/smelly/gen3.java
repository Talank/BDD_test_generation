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

    public GeneratedSteps() {
    }

    @Given("I send GET request for crypto {string}")
    public void iSendGETRequestForCrypto(String symbol) {
        LOGGER.info(String.format("Sending GET request for crypto symbol: '%s'", symbol));
        jsonResponse = new CryptoAPIBL().getDataUsingCryptoSymbol(symbol);
    }

    @Then("price change percentage should be less than {int}")
    public void priceChangePercentageShouldBeLessThan(int maxPriceChangePercent) {
        LOGGER.info(String.format("Verifying price change percentage is less than: '%d'", maxPriceChangePercent));
        new CryptoAPIBL().verifyPriceChangePercent(jsonResponse, maxPriceChangePercent);
    }
}
