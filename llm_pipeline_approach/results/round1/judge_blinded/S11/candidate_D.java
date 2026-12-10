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
    private JsonPlaceHolderBL jsonPlaceHolderBL;
    private JSONObject updatedPostResponse;
    private int deleteStatus;

    @Given('<step 1>')
    public void iCreateANewPost() {
        jsonPlaceHolderBL = new JsonPlaceHolderBL();
        jsonPlaceHolderBL.createPost();
    }

    @And('<step 2>')
    public void iModifyTitleOfTheCreatedPost() {
        updatedPostResponse = jsonPlaceHolderBL.updatePost();
    }

    @Then('<step 3>')
    public void theTitleOfThePostShouldBeUpdated() {
        jsonPlaceHolderBL.verifyPostUpdatedSuccessfully(updatedPostResponse);
    }

    @When('<step 4>')
    public void iDeleteTheModifiedPost() {
        deleteStatus = jsonPlaceHolderBL.deletePost();
    }

    @Then('<step 5>')
    public void thePostShouldBeDeletedSuccessfully() {
        jsonPlaceHolderBL.verifyIfPostDeleted(deleteStatus);
    }
}
