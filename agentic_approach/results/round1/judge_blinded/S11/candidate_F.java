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

    public GeneratedSteps() {
    }

    private JsonPlaceHolderBL getJsonPlaceHolderBL() {
        if (null == jsonPlaceHolderBL) {
            jsonPlaceHolderBL = new JsonPlaceHolderBL();
        }
        return jsonPlaceHolderBL;
    }

    @Given('<step 1>')
    public void iCreateANewPost() {
        LOGGER.info("Creating a new post");
        getJsonPlaceHolderBL().createPost();
    }

    @And('<step 2>')
    public void iModifyTitleOfTheCreatedPost() {
        LOGGER.info("Modifying title of the created post");
        updatedPostResponse = getJsonPlaceHolderBL().updatePost();
    }

    @Then('<step 3>')
    public void theTitleOfThePostShouldBeUpdated() {
        getJsonPlaceHolderBL().verifyPostUpdatedSuccessfully(updatedPostResponse);
    }

    @When('<step 4>')
    public void iDeleteTheModifiedPost() {
        LOGGER.info("Deleting the modified post");
        deleteStatus = getJsonPlaceHolderBL().deletePost();
    }

    @Then('<step 5>')
    public void thePostShouldBeDeletedSuccessfully() {
        getJsonPlaceHolderBL().verifyIfPostDeleted(deleteStatus);
    }
}
