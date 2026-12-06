
//a Promise is an object that represents the eventual completion or failure of an asynchronous operation.

//State	---Pending	Fulfilled	Rejected

//create a promise
 const promiseOne = new Promise(function(resolve, reject) {
    // DB calls, file read and write
    let error = true;

    if (error) {
        console.log("Async task is failed");
        reject();
    }
    else {
        setTimeout(() => {
            console.log("Async task is completed");
            resolve();
        }, 2000);
    }
}); 

promiseOne.then(function() {
    console.log("promise is resolved");
})
.catch(function() {
    console.log("promise is rejected");
})
.finally(function() {
    console.log("promise is either accepted or rejected");
});


const promiseTwo = new Promise(function(resolve, reject) {
    let data = null;
    // let data = { userName: "abc", password: "1234" };

    setTimeout(() => {

        if (data) {
            console.log("Data is fetched successfully");
            resolve({ data });
        }
        else {
            console.log("Promise failed");
            reject("Error: Something went wrong");
        }

    }, 2000);
});

promiseTwo
    .then(function(data) {
        console.log(data);
    })
    .catch(function(error) {
        console.log(error);
    });


async function consumerpromiseTwo() {
    try {
        const response = await promiseTwo();
        console.log(response);
    }
    catch(error) {
        console.log(error);
    }
}

consumerpromiseTwo();

const fetchuser = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();

        console.log("response from API endpoint", response);
        console.log("data from API", data);
    }
    catch(error) {
        console.log(error);
    }
};

fetchuser();
