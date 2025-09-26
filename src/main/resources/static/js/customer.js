// This ensures the jQuery code runs only after the entire HTML document is loaded and ready.
$(document).ready(function() {
	//alert('Welcome')
    // Selects the element with the ID 'myButton' and attaches a click event handler.
    $("#btn-login").click(function() {
	alert('Clicked on Login button')
        // When the button is clicked, change the text of the element with ID 'myParagraph'.
       $("#signupform").submit();
    });
    
    
    
    $('#activitylog').click(function(){
  		
  		 $("#exampleModalCenter").modal('show');
  		 $('#ModalLongTitle').text('Customer Log Activity Details');
  		 var tableGen='No activity details found!!!';
  		 $.ajax({
            url: "http://my.mit.ctb.com/mit/ctb/customerActivity", // Replace with your actual data source
            method: "GET",
            dataType: "json",
            success: function(data) {
      		// $('#ctbModelBody').text(data);
             // $('#ctbModelBody').html(data);
              $.each(data, function(index, value) {
			     tableGen = '<table class="datatable-table">' +
			    '<thead>'+
			    '<tr class="bg-info">'+
			    '<th>Customer Id</th>' +
			    '<th>IP Address</th>' +
			    '<th>Log Details</th>' +
			    '</thead>'+
			    ' <tbody>' +
			    '<tr>' +
			    ' <td>'+value.customerId +'</td>' +
			   	' <td>'+value.ipAddress +'</td>' +
			    ' <td>'+value.logDete +'</td>' +
			    ' </tr>' +
			    '</tbody>' +
			    '</table>';
			});
			    $('#ctbModelBody').html(tableGen);
			    
            },
            error: function(jqXHR, textStatus, errorThrown) {
             $('#ctbModelBody').html('Sorry Unable to process your request please try after some time');
                //console.error("Error loading data:", textStatus, errorThrown);
            }
        });
  		 
   		// modal.find('#modalProductId').text(productId);
	})

    // Selects all elements with the class 'highlightable' and adds a hover effect.
    $(".highlightable").hover(
        function() {
            // When mouse enters, add the 'highlight' class.
            $(this).addClass("highlight");
        },
        function() {
            // When mouse leaves, remove the 'highlight' class.
            $(this).removeClass("highlight");
        }
    );
    
    /*window.addEventListener('popstate', function(event) {
	    // This function will be executed when the browser's history state changes
	    // due to back/forward button clicks or history.pushState()/replaceState() calls.
		//alert('called back or forward button');
	    // You can access the state object pushed with pushState/replaceState via event.state
	    if (event.state) {
	        console.log("State data:", event.state);
	    }
	
	    // Call your desired function here
	    // myCustomFunction();
	}); */

    // An example of a simple AJAX call to fetch data.
    $("#navRegister").click(function() {
	alert("in nav register method")
        $.ajax({
            url: "http://my.mit.ctb.com:8089/mit/ctb/navRegister", // Replace with your actual data source
            method: "GET",
            dataType: "json",
            success: function(data) {
              // window.location = '/mit/ctb/customer_register';
            },
            error: function(jqXHR, textStatus, errorThrown) {
                console.error("Error loading data:", textStatus, errorThrown);
            }
        });
    });
    
    $("#btn-signup").click(function() {
        $.ajax({
            url: "http://my.mit.ctb.com:8089/mit/ctb/register", // Replace with your actual data source
            method: "GET",
            dataType: "json",
            success: function(data) {
               window.location = '/mit/ctb/register';
            },
            error: function(jqXHR, textStatus, errorThrown) {
                console.error("Error loading data:", textStatus, errorThrown);
            }
        });
    });
    
    // Table Right Click button enable and disable
    $('table.table tr').on('contextmenu', function(e) {
            e.preventDefault(); // Prevent the default browser right-click menu

            // Get the position of the right-click
            var mouseX = e.pageX;
            var mouseY = e.pageY;

            // Show the button and position it near the click
            $('#editCustomer').css({
                'display': 'block',
                'position': 'absolute',
                'left': mouseX + 'px',
                'top': mouseY-50 + 'px'
            });

            // Optionally, hide the button when clicking elsewhere
            $(document).on('click', function() {
                $('#editCustomer').hide();
            });
        });
        
      
		
		
	
	var table = $('#example').DataTable();

        $('#datatablesSimple tbody').on('dblclick', 'tr', function () {
            var data = table.row( this ).data();
            alert( 'You clicked on '+data[0]+'\'s row' );
        } );
});