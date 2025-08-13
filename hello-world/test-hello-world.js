import axios from "axios";

const url =
  "https://n582rqorgf.apigw.ntruss.com/hello-world/helloworld-practice/?blocking=true&result=true";

async function main() {
  try {
    const { data, status } = await axios.post(url, {
      name: "Seoyeon Kim",
      place: "Cloud",
    });
    console.log("STATUS:", status);
    console.log("DATA  :", data);
  } catch (err) {
    console.error(
      "ERR:",
      err.response?.status,
      err.response?.data || err.message
    );
  }
}
main();
