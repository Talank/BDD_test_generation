package com.znsio.teswiz.steps;

import com.znsio.teswiz.businessLayer.cryptoAPI.CryptoAPIBL;
import com.znsio.teswiz.runner.Runner;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import kong.unirest.HttpResponse;
import kong.unirest.JsonNode;
import kong.unirest.Unirest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.Map;

public class GeneratedSteps {
    private static final Logger LOGGER = LogManager.getLogger(GeneratedSteps.class.getName());
    private HttpResponse<JsonNode> jsonResponse;

    public GeneratedSteps() {
    }

    @Given("I send GET request for crypto {string}")
    public void iSendGETRequestForCrypto(String symbol) {
        LOGGER.info("iSendGETRequestForCrypto: symbol: '" + symbol + "'");
        Map<String, Object> testData = Runner.getTestDataAsMap("Crypto_API");
        String url = testData.get("url").toString();
        jsonResponse = Unirest.get(url)
                              .queryString("symbol", symbol)
                              .asJson();
    }

    @Then("absolute price change in last 24 hrs should be less than {int}")
    public void absolutePriceChangeInLast24HrsShouldBeLessThan(int maxPriceChange) {
        LOGGER.info("absolutePriceChangeInLast24HrsShouldBeLessThan: maxPriceChange: '" + maxPriceChange + "'");
        new CryptoAPIBL().verifyPriceChangePercent(jsonResponse, maxPriceChange);
    }
}
