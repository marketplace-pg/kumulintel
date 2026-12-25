document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('careerApplication');
  if(!form) return;
  const error=document.getElementById('formError');
  const maxTotalBytes=10*1024*1024; // FormSubmit documents a 10 MB combined upload limit
  form.addEventListener('submit',(event)=>{
    error.textContent='';
    const files=[...form.querySelectorAll('input[type="file"]')];
    let totalBytes=0;
    let oversizedFile=null;
    for(const input of files){
      for(const file of input.files){
        totalBytes+=file.size;
        if(file.size>maxTotalBytes) oversizedFile=file;
      }
    }
    if(oversizedFile || totalBytes>maxTotalBytes){
      event.preventDefault();
      error.textContent='The combined size of all uploaded documents must not exceed 10 MB. Compress the files or email your application directly to career.kumulintel@gmail.com.';
      return;
    }
    const requiredFiles=files.filter(input=>input.required);
    for(const input of requiredFiles){
      if(!input.files.length){
        event.preventDefault();
        error.textContent='Please attach every required document, or email the complete application directly to career.kumulintel@gmail.com.';
        input.focus();
        return;
      }
    }
    const button=form.querySelector('button[type="submit"]');
    if(button){button.disabled=true;button.textContent='Submitting application…';}
  });
  const dob=form.querySelector('input[name="Date of birth"]');
  if(dob){
    const today=new Date().toISOString().slice(0,10);
    dob.max=today;
  }
});
