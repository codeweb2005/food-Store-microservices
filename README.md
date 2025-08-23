# Architecture

<img src="https://github.com/user-attachments/assets/5e28812b-f18f-44d9-99e1-5c8cc74ca51f" alt="Microservice Architecture" height="300" />

This is a **food store system** implemented using a **microservice architecture**. Microservices are chosen for their **scalability** and **flexibility**.

The system is divided into four independent services:

- **Cart**
- **Auth**
- **Order**
- **Food**

Each service is **deployed separately**, making it easy to scale individually.

An **AutoScaler** is integrated for the pods, automatically adjusting the number of running instances based on **traffic load** and **CPU usage**.

---

# Deployment Instructions

To deploy this system, please refer to the **PDF guide** provided. Since this is a **microservice-based application** running on **Amazon EKS**, you need to prepare a suitable environment:

1. **Set up an EKS cluster** to host the microservices.
2. **Use Helm** to install and configure the following components:
   - **AWS Load Balancer Controller (ALB)**
   - **External DNS**
   - **Cluster Autoscaler (CA)** for dynamic scaling of worker nodes.

---

# CI/CD

To automate deployment of both **Kubernetes manifests** and **AWS infrastructure**, please check these links:

- **Kubernetes Manifests:** [Food-Store-Manifest](https://github.com/codeweb2005/Food-Store-Manifest)  
- **AWS Infrastructure:** [Food-Store-AWS](https://github.com/codeweb2005/Food-Store-AWS)
