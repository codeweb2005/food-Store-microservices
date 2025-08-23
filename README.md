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


# Preview App

## Add Food
<img src="https://github.com/user-attachments/assets/e393d860-edb1-44c2-8ac1-e6b223f1f78d" alt="Add Food Screen" width="600" />
<img src="https://github.com/user-attachments/assets/b9e38afc-4948-40c2-a337-8a2fcfe1827c" alt="Add Food Form" width="600" />

## List Food
<img src="https://github.com/user-attachments/assets/c680ca35-f5a4-4f32-b467-57292eba8f33" alt="List Food Screen" width="700" />

## CheckOut
<img src="https://github.com/user-attachments/assets/f10275c5-26dd-4732-8226-48a56e2a85e6" alt="Checkout Screen 1" width="700" />
<img src="https://github.com/user-attachments/assets/8970f4c2-bf3d-478d-aa51-2cd7d238c5b3" alt="Checkout Screen 2" width="700" />
<img src="https://github.com/user-attachments/assets/ac60ef8b-310f-423d-8621-4f60e23bc3a7" alt="Checkout Screen 3" width="700" />
<img src="https://github.com/user-attachments/assets/5eb28260-6db2-4b8f-a1d3-f744626222ea" alt="Checkout Screen 4" width="700" />


