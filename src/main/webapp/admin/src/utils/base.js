const base = {
    get() {
                return {
            url : "http://localhost:8080/ssm548ua/",
            name: "ssm548ua",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/ssm548ua/front/index.html'
        };
            },
    getProjectName(){
        return {
            projectName: "“安心看”电影购票系统"
        } 
    }
}
export default base
