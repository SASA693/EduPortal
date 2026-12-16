import React, { useEffect, useState } from 'react'
import { apiFetch } from '../api'

export default function StudentDashboard(){
  const [courses,setCourses]=useState(null)
  const [err,setErr]=useState(null)

  useEffect(()=>{
    let mounted = true
    apiFetch('/api/student/courses')
      .then(data=>{ if(mounted) setCourses(data) })
      .catch(e=>{ if(mounted) setErr(e.message || 'خطأ') })
    return ()=> mounted = false
  },[])

  if(err) return <div><h3>خطأ</h3><p>{err}</p></div>
  if(!courses) return <div>تحميل...</div>

  if(courses.length===0) return <div><h3>لا توجد كورسات مسجلة</h3></div>

  return (
    <div>
      <h3>الكورسات المسجلة</h3>
      <ul>
        {courses.map(c=> (
          <li key={c.course_id}>{c.course_name} — معرّف المعلم {c.teacher_id}</li>
        ))}
      </ul>
    </div>
  )
}
