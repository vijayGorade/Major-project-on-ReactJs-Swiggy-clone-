function ShimmerEffect()
{

const arr=[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,]
    return <>
    <div className="flex flex-row flex-wrap w-[95%] container mx-auto justify-center gap-7 items-center mt-30">
{
arr.map(()=>{
    return <div>
    <div className="w-[280px] h-[180px] bg-gray-300 rounded">   </div>
    <div  className="w-[280px] h-[20px] mt-1 bg-gray-300 rounded"></div>
        <div  className="w-[280px] h-[20px] mt-1 bg-gray-300 rounded"></div>
            <div  className="w-[280px] h-[20px] mt-1 bg-gray-300 rounded"></div>
</div>
})
}
</div>
    </>
}
export default ShimmerEffect;