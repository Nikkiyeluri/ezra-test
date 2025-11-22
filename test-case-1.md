# Test Case 1:  Schedule your scan

## Test Steps
### Part 1
- Login to https://myezra-staging.ezra.com/sign-in with email=test@test.com, password=test1234
- Verify that it goes to home page: https://myezra-staging.ezra.com/
- Verify that "Book a scan" button is available in home page
- Click on "Book a scan"
- Verify that Date of birth text box and sex at birth drop down are available
- Verify that Continue button is disabled
- Enter date "01-01-2005"
- Verify that "Heart & Lungs CT Scan" titled card is disabled


### Part 2
- Login to https://myezra-staging.ezra.com/sign-in with email=test@test.com, password=test1234
- Verify that "Book a scan" button is available
- Click on "Book a scan"
- Verify that Date of birth text box and sex at birth drop down are available
- Enter date "01-01-1975"
- Verify that "Heart & Lungs CT Scan" titled card is enabled
- Verify that all the four cards are active
- Select "MRI Scan" card
- Verify that Continue button is enabled
- Click Continue
- Verify that it goes to the url "https://myezra-staging.ezra.com/sign-up/schedule-scan"
