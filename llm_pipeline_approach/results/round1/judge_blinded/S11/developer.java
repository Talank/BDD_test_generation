// src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java
@Given('<step 1>')
    public void iCreateAPost() {
        new JsonPlaceHolderBL().createPost();
    }

// src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java
@And('<step 2>')
    public void iUpdateTitleOfThePost() {
        jsonObject = new JsonPlaceHolderBL().updatePost();
    }

// src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java
@Then('<step 3>')
    public void verifyTitleUpdated() {
        new JsonPlaceHolderBL().verifyPostUpdatedSuccessfully(jsonObject);

    }

// src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java
@When('<step 4>')
    public void iDeleteThePost() {
        statusCode= new JsonPlaceHolderBL().deletePost();
    }

// src/test/java/com/znsio/teswiz/steps/JsonPlaceHolderSteps.java
@Then('<step 5>')
    public void thePostShouldBeDeletedSuccessfully() {
        new JsonPlaceHolderBL().verifyIfPostDeleted(statusCode);
    }
