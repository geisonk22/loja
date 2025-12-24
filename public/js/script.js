console.log("This is a placeholder for the script.js file.");

console.log("script.js carregado!");
async function removeProduct(id) {
  const response = await fetch(`/product/remove/${id}`, { method: "POST" });
  const json = await response.json();
  if (json.success) {
    window.location.href = "/product";
  } else {
    window.alert("Erro ao deletar");
  }
}
console.log("Fim do arquivo verificado.");
