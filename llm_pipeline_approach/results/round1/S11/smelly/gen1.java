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

    @Given("I create a new post")
    public void iCreateANewPost() {
        jsonPlaceHolderBL = new JsonPlaceHolderBL();
        jsonPlaceHolderBL.createPost();
    }

    @And("I modify title of the created post")
    public void iModifyTitleOfTheCreatedPost() {
        updatedPostResponse = jsonPlaceHolderBL.updatePost();
    }

    @Then("the title of the post should be updated")
    public void theTitleOfThePostShouldBeUpdated() {
        jsonPlaceHolderBL.verifyPostUpdatedSuccessfully(updatedPostResponse);
    }

    @When("I delete the modified post")
    public void iDeleteTheModifiedPost() {
        deleteStatus = jsonPlaceHolderBL.deletePost();
    }

    @Then("the post should be deleted successfully")
    public void thePostShouldBeDeletedSuccessfully() {
        jsonPlaceHolderBL.verifyIfPostDeleted(deleteStatus);
    }
}
