export function sortByName(arr, order='asc')
{
    if (order === 'asc') {
        const sortedTable = arr.sort((A, B) => 
            A.name.localeCompare(B.name)
        )
        return sortedTable
    }else if (order === 'desc')
    {
        const sortedTable = arr.sort((A, B) => 
            B.name.localeCompare(A.name)
        )
        return sortedTable
    } else 
    {
        return arr
    }
}

export function sortByPrice(arr, order='asc')
{
    if (order === 'asc') {
        return arr.sort((A, B) => 
            A.price - B.price
        )
    } else if (order === 'desc') {
        return arr.sort((A, B) => 
            B.price - A.price
        )
    } else {
        return arr
    }
}

export function sortByQuantity(arr, order="asc")
{
    if (order == "asc") {
        return arr.sort((A, B) => A.quantity - B.quantity)
    }
    else if (order == 'desc') {
        return arr.sort((A, B) => B.quantity - A.quantity)
    }
    else
    {
        return arr
    }
}