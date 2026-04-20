/**
 * Edit an order
 * @param {String} _id
 * @param {Object} change
 * @returns {Promise<Object>}
 */
async function edit(_id, change) {
  const order = await get(_id)

  Object.keys(change).forEach((key) => {
    order[key] = change[key]
  })

  await order.save()

  return order
}
/**
 * Delete an order
 * @param {String} _id
 * @returns {Promise<void>}
 */
async function destroy(_id) {
  await Order.deleteOne({ _id })
}
module.exports = {
  list,
  get,
  create,
  edit,
  destroy
}