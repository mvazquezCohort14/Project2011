// boards.items_page.items 
import "dotenv/config";
import { error } from "node:console";
const MONDAY_QUERY = `
    query{
  boards(ids:18396816803) {
    items_page{
      items{
        id
        name
        column_values{
          id
          text
        }
      }
    }
  }
}
`;
 

// MakE API Resquest

export const fetchFromMondayAPI = async () => {
    if (!process.env.MONDAY_TOKEN) {
        throw new error (
            "Missing MONDAY_TOKEN! Add it to your env file."
        );
    }
    const response = await fetch ("https://api.monday.com/v2",
    {
        method: 'POST',
        headers:{
            "content-type": "application/json",
            Authorization: process.env.MONDAY_TOKEN,
        },
        body: JSON.stringify({query:MONDAY_TOKEN}),
    });

    //turn the response into Javascript object
const data= await response.JSON();
const status = response.status
return {data, status};
}

fetchFromMondayAPI()
 .then((result) => {
console.log("Yay I fetched data from monday,com!", result.data);

//Show the FULL JSON
//console.log(JSON.stringify(data,null, 2 ));
const items = result.data.boards[0].items_page.items[2]) // data : {boars: [[object]] },
const itemName = Items.map((items) => items.name)
console.table(items.map((i) => ({
  id: i.id,
  name: i.name
  column: i.column_value

})))

})

 
.catch((error) => {
  console.error( "aw shucks! Failed to fetch data from monday.com:(");
  console.error("Reason:", err.message);
process.exit(1);
 })

