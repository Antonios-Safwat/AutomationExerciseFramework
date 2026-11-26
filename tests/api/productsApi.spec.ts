import {test , expect, request } from "@playwright/test";
import { ApiHelper } from "../../utils/apiHelper";


test("Get All Products List",async({request}) => {
    const apiHelper = new ApiHelper(request);
    const response = await apiHelper.get('/api/productsList');
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.products).toBeInstanceOf(Array);
    expect(responseBody.products.length).toBeGreaterThan(0);
    expect(responseBody.products[0].id).toBeTruthy;
    expect(responseBody.products[0].name).toBe("Blue Top");
    expect(responseBody.products[0].brand).toBe("Polo");
    expect(responseBody.products[0].category.category).toBe("Tops");

});

test("Post Search Product", async ({request}) => {
    const response = await request.post('/api/searchProduct',{
        form: {
            search_product: 'Blue Top'
        }
    });
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.products[0].name).toBe ('Blue Top');
    expect(responseBody.responseCode).toBe(200);
    expect(responseBody.products[0].brand).toBe('Polo');
});
test("POST Search Product - Missing Parameter", async ({ request }) => {

    const response = await request.post('/api/searchProduct');

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.responseCode).toBe(400);

    expect(responseBody.message).toBe(
        'Bad request, search_product parameter is missing in POST request.'
    );
});