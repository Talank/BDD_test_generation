@cryptoAPI @api
Feature: Crypto-Currency data change
# CONFIG=./configs/api_local_config.properties TAG=cryptoAPI PLATFORM=api ./gradlew run

  @priceChangePercentage
  Scenario: Validate absolute price change percentage for BTC
    Given I send GET request for crypto "BTCUSDT"
    Then absolute price change percentage should be less than 20
