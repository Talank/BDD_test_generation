package com.znsio.teswiz.steps;

import com.znsio.teswiz.businessLayer.cryptoAPI.CryptoAPIBL;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import kong.unirest.HttpResponse;
import kong.unirest.JsonNode;
import kong.unirest.Unirest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

public class GeneratedSteps {
    private static final Logger LOGGER = LogManager.getLogger(GeneratedSteps.class.getName());
    private static final String CRYPTO_24HR_TICKER_URL = "https://api.binance.com/api/v3/ticker/24hr";
    private HttpResponse<JsonNode> jsonResponse;

    public GeneratedSteps() {
    }

    @When("I send GET request for crypto {string}")
    public void iSendGETRequestForCrypto(String symbol) {
        LOGGER.info("iSendGETRequestForCrypto: symbol: '{}'", symbol);
        jsonResponse = Unirest.get(CRYPTO_24HR_TICKER_URL)
                              .queryString("symbol", symbol)
                              .asJson();
        LOGGER.info("Response status: '{}'", jsonResponse.getStatus());
    }

    @Then("price change should be less than {int}")
    public void priceChangeShouldBeLessThan(int maxPriceChange) {
        LOGGER.info("priceChangeShouldBeLessThan: maxPriceChange: '{}'", maxPriceChange);
        new CryptoAPIBL().verifyPriceChangePercent(jsonResponse, maxPriceChange);
    }
}
