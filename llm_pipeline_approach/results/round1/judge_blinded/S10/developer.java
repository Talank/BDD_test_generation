// src/test/java/com/znsio/teswiz/steps/CryptoAPISteps.java
@Given('<step 1>')
    public void iSendGETRequestWithValidCryptoSymbol(String symbol) {
        jsonResponse = new CryptoAPIBL().getDataUsingCryptoSymbol(symbol);
    }

// src/test/java/com/znsio/teswiz/steps/CryptoAPISteps.java
@Then('<step 2>')
    public void iVerifyPriceChangePercentageIsLessThan(int maxPriceChangePercent) {
        new CryptoAPIBL().verifyPriceChangePercent(jsonResponse, maxPriceChangePercent);
    }
