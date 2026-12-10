package com.znsio.teswiz.steps;

import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import kong.unirest.HttpResponse;
import kong.unirest.JsonNode;
import kong.unirest.Unirest;
import kong.unirest.json.JSONObject;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import static org.assertj.core.api.Assertions.assertThat;

public class GeneratedSteps {
    private static final Logger LOGGER = LogManager.getLogger(GeneratedSteps.class.getName());
    private static final String POSTS_URL = "https://jsonplaceholder.typicode.com/posts";
    private static final String CONTENT_TYPE = "application/json; charset=UTF-8";

    private int createdPostId;
    private String updatedTitle;
    private HttpResponse<JsonNode> updateResponse;
    private HttpResponse<JsonNode> deleteResponse;

    @Given("I create a new post")
    public void iCreateANewPost() {
        JSONObject newPost = new JSONObject();
        newPost.put("title", "teswiz post");
        newPost.put("body", "post created by teswiz");
        newPost.put("userId", 1);

        HttpResponse<JsonNode> createResponse = Unirest.post(POSTS_URL)
                .header("Content-Type", CONTENT_TYPE)
                .body(newPost.toString())
                .asJson();
        LOGGER.info("Create post response: status: " + createResponse.getStatus() + ", body: " + createResponse.getBody());

        assertThat(createResponse.getStatus()).as("Status code for creating a post").isEqualTo(201);
        createdPostId = createResponse.getBody().getObject().getInt("id");
    }

    @And("I modify title of the created post")
    public void iModifyTitleOfTheCreatedPost() {
        updatedTitle = "teswiz updated title";
        JSONObject modifiedPost = new JSONObject();
        modifiedPost.put("title", updatedTitle);

        updateResponse = Unirest.patch(POSTS_URL + "/" + createdPostId)
                .header("Content-Type", CONTENT_TYPE)
                .body(modifiedPost.toString())
                .asJson();
        LOGGER.info("Update post response: status: " + updateResponse.getStatus() + ", body: " + updateResponse.getBody());
    }

    @Then("the title of the post should be updated")
    public void theTitleOfThePostShouldBeUpdated() {
        assertThat(updateResponse.getStatus()).as("Status code for updating the post").isEqualTo(200);
        assertThat(updateResponse.getBody().getObject().getString("title"))
                .as("Title of the updated post")
                .isEqualTo(updatedTitle);
    }

    @When("I delete the modified post")
    public void iDeleteTheModifiedPost() {
        deleteResponse = Unirest.delete(POSTS_URL + "/" + createdPostId).asJson();
        LOGGER.info("Delete post response: status: " + deleteResponse.getStatus() + ", body: " + deleteResponse.getBody());
    }

    @Then("the post should be deleted successfully")
    public void thePostShouldBeDeletedSuccessfully() {
        assertThat(deleteResponse.getStatus()).as("Status code for deleting the post").isEqualTo(200);
    }
}
