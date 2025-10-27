function addRow() {
  
  const table = document.getElementById("intable");
  const new_row = document.createElement("tr");

  new_row.innerHTML = `
    <td><input type="text" placeholder="Description of item/service..." style="width:100%"></td>
       <td><input type="number" class="quantity" placeholder="1" class="quantity"></td>
    <td>
      <div class="group">
        <span class="hash">${curSymbol}</span>
      <input type="text" inputmode="numeric" pattern="[0-9]*" class="rate" oninput="total(this)">
      </div>
    </td>
   <td class="amount" class="amount">US$0.00</td>
    <td class="delete" onclick="delet(this)"> x </td>
  `;

  table.appendChild(new_row);
}


function delet(meee){
  meee.parentElement.remove()

  total(meee)

}


function expandRow(rowId, label, trigger) {
  const cont = document.getElementById("extras");
  if (document.getElementById(rowId)) return;

  const expand = document.createElement("div");
  expand.classList.add("extra-row");
  expand.id = rowId;

  expand.innerHTML = `
    <div class="label">${label}</div>
    <div class="value">
      <div class="group">
        <span class="hash">${curSymbol}</span>
        <input type="text" inputmode="numeric" pattern="[0-9]*" class="val">
      </div>
      <span class="close-btn">×</span>
    </div>
  `;

  // attach close handler
  expand.querySelector(".close-btn").addEventListener("click", () => {
    collapseRow(rowId, trigger);
  });

  cont.appendChild(expand);
  trigger.style.display = "none";

  // ✅ Add this small part:
  const inputField = expand.querySelector('.val');
  inputField.addEventListener('input', () => {
    console.log('Discount:', getExtraValue('discount'));
    console.log('Tax:', getExtraValue('tax'));
    console.log('Shipping:', getExtraValue('shipping'));
  });
}



function collapseRow(rowId, trigger) {
  const row = document.getElementById(rowId);
  if (row) row.remove();

  // show the trigger button back
  trigger.style.display = "inline";
 }

// attach click handlers
document.querySelectorAll("#foott span").forEach(btn => {
  btn.addEventListener("click", () => {
    expandRow(btn.dataset.row, btn.dataset.label, btn);
  });
});


let sum = 0;
let cur = 'USD';
let curSymbol = "$";

function getCurrency() {
  const select = document.getElementById("currency");
  const option = select.options[select.selectedIndex];
  cur = select.value;

  // Extract the symbol inside ( )
  const text = option.text; // e.g. "INR (₹)"
  curSymbol = text.match(/\((.*?)\)/)[1]; 


    document.querySelectorAll(".hash").forEach(span => {
    span.textContent = curSymbol;
    });

  sum = 0;
  const allRows = document.querySelectorAll("#intable tr");
  allRows.forEach(tr => {
    let q = Number(tr.querySelector('.quantity')?.value) || 0;
    let r = Number(tr.querySelector('.rate')?.value) || 0;
    let rowTotal = q * r;
    sum += rowTotal;

    const amountCell = tr.querySelector('.amount');
    if (amountCell) {
      amountCell.innerText = `${cur} ${rowTotal.toFixed(2)}`;
    }
  });



  document.querySelector('#subtotal').innerText = `${cur} ${sum.toFixed(3)}`;
  document.querySelector('#total').innerText = `${cur} ${sum.toFixed(2)}`;
  document.querySelector('#balance').innerText = `${cur} ${sum.toFixed(2)}`;
   document.querySelector('.amount').innerText = `${cur}${total_invoice.toFixed(2)}`;

}

function getExtraValue(id) {
  const input = document.querySelector(`#${id} .val`);
  return input ? Number(input.value) || 0 : 0;
}


function total(data) {

 const row = data.closest("tr");

  let quantity = Number(row.querySelector('.quantity').value) || 0;
  let rate = Number(row.querySelector('.rate').value) || 0;


 let total_invoice = quantity * rate;
  row.querySelector('.amount').innerText = `${cur}${total_invoice.toFixed(2)}`;


  sum = 0;
  const allRows = document.querySelectorAll("#intable tr");

  allRows.forEach(tr => {
    let q = Number(tr.querySelector('.quantity')?.value) || 0;
    let r = Number(tr.querySelector('.rate')?.value) || 0;
    sum += q * r;
  });

  document.querySelector('#subtotal').innerText = `${cur} ${sum.toFixed(3)}`;
  document.querySelector('#total').innerText = `${cur} ${sum.toFixed(2)}`;
  document.querySelector('#balance').innerText = `${cur} ${sum.toFixed(2)}`;

}


function balance() {
  let amt_paid = Number(document.querySelector('#paid').value) || 0;
  let amt = sum - amt_paid;
  document.querySelector('#balance').innerText = `${cur} ${amt.toFixed(2)}`;


}


    function save(){
         confirm("Do you want to make this invoice the default template,overwriting the current one?")
    }




  const logoInput = document.getElementById("logoInput");
  const logoPreview = document.getElementById("logoPreview");
  const uploadLabel = document.getElementById("uploadLabel");

  logoInput.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        logoPreview.src = e.target.result;
        logoPreview.style.display = "block";

        // hide the "+ Add Your Logo" label
        uploadLabel.style.display = "none";
      };
      reader.readAsDataURL(file);
    }
  });


