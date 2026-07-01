import 'react'

function Card({channel ,btntext="buy it",someobj}) {
    console.log(channel);
        console.log(someobj);
        console.log(btntext)

  
    return (
        <div className="w-160 flex flex-col rounded-xl bg-white min-h-[19rem] ">
      <div>
        <img
          src="https://cdn.vox-cdn.com/thumbor/ZkmdkuJUTLgJh96_FWQ5zweGGxo=/1400x1400/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/23084330/bored_ape_nft_accidental_.jpg"
          alt="test"
          className="object-cover object-center rounded-t-xl"
        />
      </div>
      <div className="flex flex-col py-3 px-3 pb-10">
        <div className="flex justify-center ">
          <h1 className="font-bold ">Bored ape nft accidental</h1>
          <h1>Price</h1>
          <button className='bg-black flex flex-col py-2 px-2 pb-2 pu-2'>{btntext}</button>
        </div>
        <div className="flex  justify-center">
          <p>#345</p>
          <p>0.01</p>
        </div>
      </div>
    </div>
    )
}

export default Card
