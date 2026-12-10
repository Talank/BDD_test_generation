// src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java
@Given("I create a new post")
    public void iCreateAPost() {
        new JsonPlaceHolderBL().createPost();
    }

// src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java
@And("I modify title of the created post")
    public void iUpdateTitleOfThePost() {
        jsonObject = new JsonPlaceHolderBL().updatePost();
    }

// src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java
@Then("the title of the post should be updated")
    public void verifyTitleUpdated() {
        new JsonPlaceHolderBL().verifyPostUpdatedSuccessfully(jsonObject);

    }

// src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java
@When("I delete the modified post")
    public void iDeleteThePost() {
        statusCode= new JsonPlaceHolderBL().deletePost();
    }

// src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java
@Then("the post should be deleted successfully")
    public void thePostShouldBeDeletedSuccessfully() {
        new JsonPlaceHolderBL().verifyIfPostDeleted(statusCode);
    }
