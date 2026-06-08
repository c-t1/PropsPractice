function InventoryItem ({ name, type, quantity = 0, price = 0})
{
	return (
		<div>
			<h2> {name} </h2>
			<p> <b>({type}) </b> </p>
			<p>Total Quantity: {quantity}</p>
			<p>Price: ${price} </p>
			{quantity < 5 && <Message> ⚠️ Low Stock </Message> }
			{quantity * price > 1000 && <Message> 🛡️ High Value - We Recommend You Select Purchase Protection!</Message> }
		</div>
	);
}