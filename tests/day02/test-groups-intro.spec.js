import {test} from '@playwright/test';

test.describe("Group 1", () => {

    test.beforeAll(async () => {
        console.log("++++++++++++++++++");
    });

    test.afterAll(async () => {
        console.log("++++++++++++++++++");
    });

    test.beforeEach(async () => {
        console.log("Before each test in Group 1");
    });

    test.afterEach(async () => {
        console.log("After each test in Group 1");
    });
    
    test("test case 1", async() => {
        console.log("test case 1 is executed");
    });

    test("test case 2", async () => {
        console.log("test case 2 is executed");
    })

    test("test case 3", async () => {
        console.log("test case 3 is executed");
    });

});