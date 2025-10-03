function add_data () 
    {
        

        let idnumber = document.getElementById("idnumber").value;
        let fullname = document.getElementById("firstname").value;
        let lastname = document.getElementById("lastname").value;
        let middlename = document.getElementById("middlename").value;
        let section = document.getElementById("section").value;
        let course = document.getElementById("course").value;

       document.getElementById('table').innerHTML += '<tr><td>' + idnumber + '</td><td>' + fullname + '</td><td>' + lastname + '</td><td>' + middlename + '</td><td>' + section + '</td><td>' + course + '</td></tr>';
       document.getElementById('idnumber').value="";
       document.getElementById('firstname').value="";
       document.getElementById('lastname').value="";
       document.getElementById('middlename').value="";
       document.getElementById('section').value="";
       document.getElementById('course').value="";
         
    
    }     
