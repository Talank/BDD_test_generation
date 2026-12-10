package com.znsio.teswiz.steps;

import com.znsio.teswiz.businessLayer.restUser.JsonPlaceHolderBL;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import kong.unirest.json.JSONObject;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

public class GeneratedSteps {
    private static final Logger LOGGER = LogManager.getLogger(GeneratedSteps.class.getName());
    private JSONObject jsonResponse;
    private int deleteStatus;

    public GeneratedSteps() {
    }

    @Given('<step 1>')
    public void iCreateANewPost() {
        LOGGER.info("iCreateANewPost");
        new JsonPlaceHolderBL().createPost();
    }

    @And('<step 2>')
    public void iModifyTitleOfTheCreatedPost() {
        LOGGER.info("iModifyTitleOfTheCreatedPost");
        jsonResponse = new JsonPlaceHolderBL().updatePost();
    }

    @Then('<step 3>')
    public void theTitleOfThePostShouldBeUpdated() {
        LOGGER.info("theTitleOfThePostShouldBeUpdated");
        new JsonPlaceHolderBL().verifyPostUpdatedSuccessfully(jsonResponse);
    }

    @When('<step 4>')
    public void iDeleteTheModifiedPost() {
        LOGGER.info("iDeleteTheModifiedPost");
        deleteStatus = new JsonPlaceHolderBL().deletePost();
    }

    @Then('<step 5>')
    public void thePostShouldBeDeletedSuccessfully() {
        LOGGER.info("thePostShouldBeDeletedSuccessfully");
        new JsonPlaceHolderBL().verifyIfPostDeleted(deleteStatus);
    }
}
