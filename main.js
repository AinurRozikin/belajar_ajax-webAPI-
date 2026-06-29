let barang = document.querySelector("p");
let data;

const dapatkanData = async () => {
  try {
    const res = await fetch("https://api.restful-api.dev/objects");
    data = await res.json();
    barang.innerText = JSON.stringify(data, null, 1);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
};

dapatkanData();
