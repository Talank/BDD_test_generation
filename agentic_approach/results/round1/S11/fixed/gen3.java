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

    @Given("I create a new post")
    public void iCreateANewPost() {
        LOGGER.info("iCreateANewPost");
        new JsonPlaceHolderBL().createPost();
    }

    @And("I modify title of the created post")
    public void iModifyTitleOfTheCreatedPost() {
        LOGGER.info("iModifyTitleOfTheCreatedPost");
        jsonResponse = new JsonPlaceHolderBL().updatePost();
    }

    @Then("the title of the post should be updated")
    public void theTitleOfThePostShouldBeUpdated() {
        LOGGER.info("theTitleOfThePostShouldBeUpdated");
        new JsonPlaceHolderBL().verifyPostUpdatedSuccessfully(jsonResponse);
    }

    @When("I delete the modified post")
    public void iDeleteTheModifiedPost() {
        LOGGER.info("iDeleteTheModifiedPost");
        deleteStatus = new JsonPlaceHolderBL().deletePost();
    }

    @Then("the post should be deleted successfully")
    public void thePostShouldBeDeletedSuccessfully() {
        LOGGER.info("thePostShouldBeDeletedSuccessfully");
        new JsonPlaceHolderBL().verifyIfPostDeleted(deleteStatus);
    }
}
