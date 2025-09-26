/**
 * 
 */
 
 function viewCustomer(customer){
			alert(customerId);
			 $("#exampleModalCenter").modal('show');
			var tableGen='<div class="row mb-3">';
			
            tableGen = tableGen + '<div class="col-md-6">'
                  + '<div class="form-floating mb-3 mb-md-0">'
                  + '<span class="form-control">'+customer.customerId+'</span></div>'
                    
                  +'  <label for="customerId">Customer ID</label>'
                
            +'</div>';
            $('#ctbModelBody').html(tableGen);
		}