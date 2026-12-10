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

    @Given('<step 1>')
    public void iSendGETRequestForCrypto(String symbol) {
        LOGGER.info(System.out.printf("iSendGETRequestForCrypto - symbol: '%s'", symbol));
        jsonResponse = new CryptoAPIBL().getDataUsingCryptoSymbol(symbol);
    }

    @Then('<step 2>')
    public void absolutePriceChangeInLast24HrsShouldBeLessThan(int maxPriceChange) {
        LOGGER.info(System.out.printf("absolutePriceChangeInLast24HrsShouldBeLessThan - maxPriceChange: '%d'", maxPriceChange));
        new CryptoAPIBL().verifypriceChange(jsonResponse, maxPriceChange);
    }
}
