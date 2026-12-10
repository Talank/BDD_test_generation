package com.znsio.teswiz.steps;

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

    private static final String ORIGINAL_TITLE = "teswiz original title";
    private static final String MODIFIED_TITLE = "teswiz modified title";

    private Object createdPostId;
    private HttpResponse<JsonNode> modifyResponse;
    private HttpResponse<JsonNode> deleteResponse;

    @Given("I create a new post")
    public void iCreateANewPost() {
        JSONObject newPost = new JSONObject();
        newPost.put("title", ORIGINAL_TITLE);
        newPost.put("body", "teswiz post body");
        newPost.put("userId", 1);

        HttpResponse<JsonNode> createResponse = Unirest.post(POSTS_URL)
                .header("Content-Type", "application/json; charset=UTF-8")
                .body(newPost)
                .asJson();
        LOGGER.info("Create post response status: " + createResponse.getStatus());

        assertThat(createResponse.getStatus()).as("Status code for creating a post").isEqualTo(201);
        createdPostId = createResponse.getBody().getObject().get("id");
        assertThat(createdPostId).as("Id of the created post").isNotNull();
    }

    @Given("I modify title of the created post")
    public void iModifyTitleOfTheCreatedPost() {
        JSONObject modification = new JSONObject();
        modification.put("title", MODIFIED_TITLE);

        modifyResponse = Unirest.patch(POSTS_URL + "/" + createdPostId)
                .header("Content-Type", "application/json; charset=UTF-8")
                .body(modification)
                .asJson();
        LOGGER.info("Modify post response status: " + modifyResponse.getStatus());
    }

    @Then("the title of the post should be updated")
    public void theTitleOfThePostShouldBeUpdated() {
        assertThat(modifyResponse.getStatus()).as("Status code for modifying the post").isEqualTo(200);
        assertThat(modifyResponse.getBody().getObject().getString("title"))
                .as("Title of the modified post")
                .isEqualTo(MODIFIED_TITLE);
    }

    @When("I delete the modified post")
    public void iDeleteTheModifiedPost() {
        deleteResponse = Unirest.delete(POSTS_URL + "/" + createdPostId).asJson();
        LOGGER.info("Delete post response status: " + deleteResponse.getStatus());
    }

    @Then("the delete request should return a successful status code")
    public void theDeleteRequestShouldReturnASuccessfulStatusCode() {
        assertThat(deleteResponse.getStatus()).as("Status code for deleting the post").isEqualTo(200);
    }
}
