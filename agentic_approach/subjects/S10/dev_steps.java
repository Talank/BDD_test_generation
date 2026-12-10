// src/test/java/com/znsio/teswiz/steps/CryptoAPISteps.java
@Given("I send GET request for crypto {string}")
    public void iSendGETRequestWithValidCryptoSymbol(String symbol) {
        jsonResponse = new CryptoAPIBL().getDataUsingCryptoSymbol(symbol);
    }

// src/test/java/com/znsio/teswiz/steps/CryptoAPISteps.java
@Then("price change percentage should be less than {int}")
    public void iVerifyPriceChangePercentageIsLessThan(int maxPriceChangePercent) {
        new CryptoAPIBL().verifyPriceChangePercent(jsonResponse, maxPriceChangePercent);
    }
