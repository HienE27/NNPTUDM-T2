
// Câu 1: hàm constructor Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: tạo mảng products (ít nhất 5 sản phẩm, >= 2 danh mục)
const products = [
    new Product(1, "T-Shirt", 25, 10, "Clothing", true),
    new Product(2, "Baseball Cap", 15, 5, "Accessories", true),
    new Product(3, "Leather Belt", 35, 0, "Accessories", false),
    new Product(4, "Wireless Mouse", 40, 7, "Electronics", true),
    new Product(5, "Sunglasses", 55, 3, "Accessories", true),
    new Product(6, "Jeans", 60, 2, "Clothing", true)
];

// Câu 3: tạo mảng mới chỉ chứa name và price của mỗi sản phẩm
function getNamePriceArray(productList) {
    return productList.map((product) => ({ name: product.name, price: product.price }));
}

// Câu 4: lọc các sản phẩm còn hàng (quantity > 0)
function filterInStock(productList) {
    return productList.filter((product) => product.quantity > 0);
}

// Câu 5: kiểm tra xem có ít nhất một sản phẩm có giá > 30 hay không
function hasProductOverPrice(productList, threshold = 30) {
    return productList.some((product) => product.price > threshold);
}

// Câu 6: kiểm tra xem tất cả sản phẩm thuộc danh mục \"Accessories\" có đang được bán (isAvailable === true) không
function allAccessoriesAvailable(productList) {
    const accessories = productList.filter((product) => product.category === "Accessories");
    if (accessories.length === 0) {
        // Nếu không có sản phẩm thuộc danh mục Accessories, tuỳ cách hiểu có thể coi là true hoặc false.
        // Ở đây trả về false để biểu thị không có Accessories để kiểm tra.
        return false;
    }
    return accessories.every((product) => product.isAvailable === true);
}

// Câu 7: tính tổng giá trị kho hàng (tổng price * quantity)
function calculateTotalInventoryValue(productList) {
    return productList.reduce((total, product) => total + product.price * product.quantity, 0);
}

// Câu 8: dùng for...of để duyệt mảng products và in: Tên sản phẩm - Danh mục - Trạng thái
function printProductsForOf(productList) {
    for (const product of productList) {
        const statusText = product.isAvailable ? "Đang bán" : "Ngừng bán";
        console.log(`${product.name} - ${product.category} - ${statusText}`);
    }
}

// Câu 9: dùng for...in để:
//  - In ra tên thuộc tính
//  - In ra giá trị tương ứng
function printPropertiesForIn(product) {
    for (const propertyName in product) {
        if (Object.prototype.hasOwnProperty.call(product, propertyName)) {
            console.log(`${propertyName}: ${product[propertyName]}`);
        }
    }
}

// Câu 10: lấy danh sách tên các sản phẩm đang bán và còn hàng
function getAvailableProductNames(productList) {
    return productList
        .filter((product) => product.isAvailable === true && product.quantity > 0)
        .map((product) => product.name);
}

// --- Ví dụ xuất ra console ---
console.log("=== Câu 3: Mảng name/price ===");
console.log(getNamePriceArray(products));
console.log();

console.log("=== Câu 4: Sản phẩm còn hàng (quantity > 0) ===");
console.log(filterInStock(products));
console.log();

console.log("=== Câu 5: Có ít nhất một sản phẩm giá > 30? ===");
console.log(hasProductOverPrice(products, 30));
console.log();

console.log('=== Câu 6: Tất cả "Accessories" đang được bán? ===');
console.log(allAccessoriesAvailable(products));
console.log();

console.log("=== Câu 7: Tổng giá trị kho hàng ===");
console.log(calculateTotalInventoryValue(products));
console.log();

console.log("=== Câu 8: Duyệt bằng for...of ===");
printProductsForOf(products);
console.log();

console.log("=== Câu 9: In thuộc tính bằng for...in (sản phẩm đầu tiên) ===");
printPropertiesForIn(products[0]);
console.log();

console.log("=== Câu 10: Tên các sản phẩm đang bán và còn hàng ===");
console.log(getAvailableProductNames(products));
console.log();



