let browser = "Chrome";

function checkBrowserVersion(callback) {
    //console.log("Hi")
    setTimeout(function () {
       callback(browser);
    }, 5000);
}

function displayBrowserVersion() 
{
    console.log("Browser Version:", browser);

}

checkBrowserVersion(displayBrowserVersion) 

