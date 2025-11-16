import { Input, Select, Box, Flex, Text } from '@chakra-ui/react'


export function ShirtForm ({measurements, setMeasurements, emptyFields, inputStyle,
     handleSelectChange, clothe, error, showSelect = true}) {

        const handleChange = (field) => (e) =>
             { setMeasurements({ ...measurements, [field]: e.target.value }); };
    
    return (
        <>
        {error && <p className='error' style={{color: 'red'}}>{error}</p>} 
            <Box as='div'
            display={'flex'}
            flexDirection={{base: 'row', md: 'column'}} 
            w={{base: '100%', md: '100%'}}
            justifyContent='center'
            alignItems='center'
            flexWrap={{base: 'wrap', md: 'nowrap'}}
            >
           {showSelect && ( 
            <Select sx={inputStyle}
                name="clothe" onChange={handleSelectChange} value={clothe}>
                <optgroup>
                    <option value="Select clothe">Select Clothe</option>
                    <option value="Skirt">Skirt</option>
                    <option value="Shirt">Shirt</option>
                    <option value="Native">Native</option>
                    <option value="Suit">Suit</option>
                    <option value="Trouser">Trouser</option>
                </optgroup>
            </Select>
           )}
   
            <Input sx={inputStyle}type="text" placeholder='hand'
                onChange={handleChange('hand')} value={measurements.hand || ''}
            className={emptyFields?.includes("hand") ? 'error' : ''}/>

            <Input sx={inputStyle}type="text" placeholder='neck'
                onChange={handleChange('neck')} value={measurements.neck || ''}
            className={emptyFields?.includes("neck") ? 'error' : ''}/>
            
            <Input sx={inputStyle}type="text" placeholder='shoulder'
                onChange={handleChange('should')} value={measurements.should || ''}
            className={emptyFields?.includes("should") ? 'error' : ''}/>

            <Input sx={inputStyle}type="text" placeholder='body'
                onChange={handleChange('body')} value={measurements.body || ''}
            className={emptyFields?.includes("body") ? 'error' : ''}/>
            </Box>
        </>
     );
}
export function NativeForm ({show, measurements, setMeasurements,
     emptyFields, inputStyle, handleSelectChange, clothe,
    handleSwipe, handleShirt, error, active, showSelect = true
    }) {

        const handleChange = (field) => (e) =>
        { 
        setMeasurements({ ...measurements, [field]: e.target.value });
        };
    
    return ( 
    <>
            {error && <p className='error' style={{color: 'red'}}>{error}</p>} 
            <Flex p={'15px 0'} bg={'#f3f3f3'} justifyContent={'space-around'}
             mb={'13px'} w={'100%'}>
                <Text onClick={handleShirt}
                 opacity={active === "Shirt" ? 1 : 0.5}
                 transition="opacity 0.3s ease"
                 _hover={{ opacity: 1 }}
                 cursor={'pointer'}
                >Shirt</Text>
                <Text onClick={handleSwipe}
                 opacity={active === "Trouser" ? 1 : 0.5}
                 transition="opacity 0.3s ease"
                 _hover={{ opacity: 1 }}
                 cursor={'pointer'}
                >Trouser</Text>
            </Flex>
            {show && 
                <Box display='flex'
                flexDirection={{base: 'row', md: 'column'}} 
                w={{base: '100%', md: '100%'}}
                justifyContent='center'
                alignItems='center'
                flexWrap={{base: 'wrap', md: 'nowrap'}}> 
                {showSelect && (     
                <Select sx={inputStyle} name="clothe" 
                     onChange={handleSelectChange} value={clothe}>
                    <optgroup>
                        <option value="Select clothe">Select Clothe</option>
                        <option value="Skirt">Skirt</option>
                        <option value="Shirt">Shirt</option>
                        <option value="Native">Native</option>
                        <option value="Suit">Suit</option>
                        <option value="Trouser">Trouser</option>
                    </optgroup>
                </Select>
                )}
           
                <Input sx={inputStyle} type="text" placeholder='Hand'
                 onChange={handleChange('hand')} value={measurements.hand || ''} 
                 className={emptyFields.includes("hand") ? 'error' : ''}/>
           
                <Input sx={inputStyle} type="text" placeholder='Neck' 
                onChange={handleChange('neck')} value={measurements.neck || ''} 
                className={emptyFields.includes("neck") ? 'error' : ''}/>
          
                <Input sx={inputStyle} type="text" placeholder='Shoulder'
                 onChange={handleChange('should')} value={measurements.should || ''} 
                 className={emptyFields.includes("should") ? 'error' : ''}/>
              
                <Input sx={inputStyle} type="text" placeholder='Bodyshow'
                 onChange={handleChange('body')} value={measurements.body || ''} 
                 className={emptyFields.includes("body") ? 'error' : ''}/>
               
                <Input sx={inputStyle} type="text" placeholder='shirtLength'
                 onChange={handleChange('shirtlength')} value={measurements.shirtlength || ''} 
                 className={emptyFields.includes("shirtlength") ? 'error' : ''}/>
          </Box>  
           }
    
           {!show &&
            <Box display='flex'
            flexDirection={{base: 'row', md: 'column'}} 
            w={{base: '100%', md: '100%'}}
            justifyContent='center'
            alignItems='center'
            flexWrap={{base: 'wrap', md: 'nowrap'}}>
                <Input sx={inputStyle} type="text" placeholder='ankle' 
                onChange={handleChange('ankle')} value={measurements.ankle || ''} 
                className={emptyFields.includes("ankle") ? 'error' : ''}/>
    
                <Input sx={inputStyle} type="text" placeholder='thigh'
                 onChange={handleChange('thigh')} value={measurements.thigh || ''} 
                 className={emptyFields.includes("thigh") ? 'error' : ''}/>
                
                <Input sx={inputStyle} type="text" placeholder='waist'
                 onChange={handleChange('waist')} value={measurements.waist || ''} 
                 className={emptyFields.includes("waist") ? 'error' : ''}/>
                
                <Input sx={inputStyle} type="text" placeholder='trouserLength' 
                onChange={handleChange('trouserlength')} value={measurements.trouserlength || ''} 
                className={emptyFields.includes("trouserlength") ? 'error' : ''}
                />
            </Box>
         }
        </>
     );
}
export function SuitForm ({show, measurements, setMeasurements,
     emptyFields, inputStyle, handleSelectChange, clothe,
    handleSwipe, handleShirt, error, active, showSelect = true
    }) {
        const handleChange = (field) => (e) =>
        { 
        setMeasurements({ ...measurements, [field]: e.target.value });
        };
    
    return ( 
    <>
             {error && <p className='error' style={{color: 'red'}}>{error}</p>} 
            <Flex p={'15px 0'} bg={'#f3f3f3'} justifyContent={'space-around'}
             mb={'13px'} w={'100%'}>
                <Text onClick={handleShirt}
                 opacity={active === "Shirt" ? 1 : 0.5}
                 transition="opacity 0.3s ease"
                 _hover={{ opacity: 1 }}
                 cursor={'pointer'}
                >Shirt</Text>
                <Text onClick={handleSwipe}
                 opacity={active === "Trouser" ? 1 : 0.5}
                 transition="opacity 0.3s ease"
                 _hover={{ opacity: 1 }}
                 cursor={'pointer'}
                >Trouser</Text>
            </Flex>
            {show && 
                <Box display='flex'
                flexDirection={{base: 'row', md: 'column'}} 
                w={{base: '100%', md: '100%'}}
                justifyContent='center'
                alignItems='center'
                flexWrap={{base: 'wrap', md: 'nowrap'}}>  
                {showSelect && (    
                <Select sx={inputStyle} name="clothe" 
                     onChange={handleSelectChange} value={clothe}>
                    <optgroup>
                        <option value="Select clothe">Select Clothe</option>
                        <option value="Skirt">Skirt</option>
                        <option value="Shirt">Shirt</option>
                        <option value="Native">Native</option>
                        <option value="Suit">Suit</option>
                        <option value="Trouser">Trouser</option>
                    </optgroup>
                </Select>
                )}
           
                <Input sx={inputStyle} type="text" placeholder='Hand'
                 onChange={handleChange('hand')} value={measurements.hand || ''} 
                 className={emptyFields.includes("hand") ? 'error' : ''}/>
           
                <Input sx={inputStyle} type="text" placeholder='Neck' 
                onChange={handleChange('neck')} value={measurements.neck || ''} 
                className={emptyFields.includes("neck") ? 'error' : ''}/>
          
                <Input sx={inputStyle} type="text" placeholder='Shoulder'
                 onChange={handleChange('should')} value={measurements.should || ''} 
                 className={emptyFields.includes("should") ? 'error' : ''}/>
              
                <Input sx={inputStyle} type="text" placeholder='Bodyshow'
                 onChange={handleChange('body')} value={measurements.body || ''} 
                 className={emptyFields.includes("body") ? 'error' : ''}/>
               
                <Input sx={inputStyle} type="text" placeholder='shirtLength'
                 onChange={handleChange('shirtlength')} value={measurements.shirtlength || ''} 
                 className={emptyFields.includes("shirtlength") ? 'error' : ''}/>
          </Box>  
           }
    
           {!show &&
            <Box display='flex'
            flexDirection={{base: 'row', md: 'column'}} 
            w={{base: '100%', md: '100%'}}
            justifyContent='center'
            alignItems='center'
            flexWrap={{base: 'wrap', md: 'nowrap'}}>
                <Input sx={inputStyle} type="text" placeholder='ankle' 
                onChange={handleChange('ankle')} value={measurements.ankle || ''} 
                className={emptyFields.includes("ankle") ? 'error' : ''}/>
    
                <Input sx={inputStyle} type="text" placeholder='thigh'
                 onChange={handleChange('thigh')} value={measurements.thigh || ''} 
                 className={emptyFields.includes("thigh") ? 'error' : ''}/>
                
                <Input sx={inputStyle} type="text" placeholder='waist'
                 onChange={handleChange('waist')} value={measurements.waist || ''} 
                 className={emptyFields.includes("waist") ? 'error' : ''}/>
                
                <Input sx={inputStyle} type="text" placeholder='trouserLength' 
                onChange={handleChange('trouserlength')} value={measurements.trouserlength || ''} 
                className={emptyFields.includes("trouserlength") ? 'error' : ''}
                />
            </Box>
         }
        </>
     );
}
export function SkirtForm  ({measurements, setMeasurements, emptyFields, inputStyle,
     handleSelectChange, clothe, error, showSelect = true}) {

    const handleChange = (field) => (e) => 
        { setMeasurements({ ...measurements, [field]: e.target.value }); };
    
    return ( 
            <>
            {error && <p className='error' style={{color: 'red'}}>{error}</p>}  
            <Box as='div'
                display={'flex'}
                flexDirection={{base: 'row', md: 'column'}} 
                w={{base: '100%', md: '100%'}}
                justifyContent='center'
                alignItems='center'
                flexWrap={{base: 'wrap', md: 'nowrap'}}
                >
            {showSelect && ( 
            <Select sx={inputStyle} name="clothe" 
                    onChange={handleSelectChange} value={clothe}>
                <optgroup>
                    <option value="Select clothe">Select Clothe</option>
                    <option value="Skirt">Skirt</option>
                    <option value="Shirt">Shirt</option>
                    <option value="Native">Native</option>
                    <option value="Suit">Suit</option>
                    <option value="Trouser">Trouser</option>
                </optgroup>
            </Select>
            )}
            
            <Input sx={inputStyle} type="text" placeholder='length'
             onChange={handleChange('length')} value={measurements?.length || ''} 
             className={emptyFields?.includes("length") ? 'error' : ''}/>
            
            <Input sx={inputStyle} type="text" placeholder='waist'
             onChange={handleChange('waist')} value={measurements?.waist || ''} 
              className={emptyFields?.includes("waist") ? 'error' : ''}/>
            
            <Input sx={inputStyle} type="text" placeholder='style'
             onChange={handleChange('style')} value={measurements?.style || ''} 
             className={emptyFields?.includes("style") ? 'error' : ''}/>
            </Box>
        </>
     );
}
 
export function TrouserForm  ({measurements, setMeasurements, emptyFields, inputStyle,
     handleSelectChange, clothe, error, showSelect = true}) {

         const handleChange = (field) => (e) =>
        { 
        setMeasurements({ ...measurements, [field]: e.target.value });
        };
    
    return ( 
     <>
         {error && <p className='error' style={{color: 'red'}}>{error}</p>} 
        <Box display='flex'
            flexDirection={{base: 'row', md: 'column'}} 
            w={{base: '100%', md: '100%'}}
            justifyContent='center'
            alignItems='center'
            flexWrap={{base: 'wrap', md: 'nowrap'}}> 
            {showSelect && ( 
            <Select sx={inputStyle}
                name="clothe" onChange={handleSelectChange}
                value={clothe}>
                <optgroup>
                    <option value="Select clothe">Select Clothe</option>
                    <option value="Skirt">Skirt</option>
                    <option value="Shirt">Shirt</option>
                    <option value="Native">Native</option>
                    <option value="Suit">Suit</option>
                    <option value="Trouser">Trouser</option>
                </optgroup>
            </Select>
            )}

            <Input sx={inputStyle} type="text" placeholder='length' 
            onChange={handleChange('length')} value={measurements?.length || ''} 
            className={emptyFields?.includes("length") ? 'error' : ''}/>

            <Input sx={inputStyle} type="text" placeholder='waist'
             onChange={handleChange('waist')} value={measurements?.waist || ''} 
             className={emptyFields?.includes("waist") ? 'error' : ''}/>

            <Input sx={inputStyle} type="text" placeholder='thigh'
             onChange={handleChange('thigh')} value={measurements?.thigh || ''} 
             className={emptyFields?.includes("thigh") ? 'error' : ''}/>

            <Input sx={inputStyle} type="text" placeholder='ankle'
             onChange={handleChange('ankle')} value={measurements?.ankle || ''} 
             className={emptyFields?.includes("ankle") ? 'error' : ''}/>
        </Box>
     </>
     );
}
 