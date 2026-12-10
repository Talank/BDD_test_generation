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
    private static final String CRYPTO_TICKER_URL = "https://api.binance.com/api/v3/ticker/24hr";
    private HttpResponse<JsonNode> jsonResponse;

    public GeneratedSteps() {
    }

    @When("I send GET request for crypto {string}")
    public void iSendGETRequestForCrypto(String symbol) {
        LOGGER.info(System.out.printf("iSendGETRequestForCrypto - Symbol: '%s'%n", symbol));
        jsonResponse = Unirest.get(CRYPTO_TICKER_URL)
                              .queryString("symbol", symbol)
                              .asJson();
    }

    @Then("price change percentage should be less than {int}")
    public void priceChangePercentageShouldBeLessThan(int maxPriceChange) {
        LOGGER.info(System.out.printf("priceChangePercentageShouldBeLessThan - Max price change: '%d'%n", maxPriceChange));
        new CryptoAPIBL().verifypriceChange(jsonResponse, maxPriceChange);
    }
}
